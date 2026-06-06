import requests
import json
import time

BASE_URL = "http://localhost:8080/api/v1"

def run_tests():
    print("Running Integration Tests against localhost:8080...")

    # 1. Create a user with emergency contacts
    print("\n--- 1. Creating User ---")
    user_payload = {
        "account_id": f"test_acc_{int(time.time())}",
        "emergency_contacts": '["+918800318905"]'
    }
    resp = requests.post(f"{BASE_URL}/users/", json=user_payload)
    if resp.status_code == 200:
        user_data = resp.json()
        print(f"User created: {user_data}")
        user_id = user_data['id']
    else:
        print(f"Failed to create user. Status: {resp.status_code}, Body: {resp.text}")
        return

    headers = {
        "X-User-Id": user_id
    }

    # 2. Trigger an SOS Incident
    print("\n--- 2. Triggering SOS Incident ---")
    incident_payload = {
        "trigger_source": "pin",
        "threat_level": 5
    }
    resp = requests.post(f"{BASE_URL}/incidents/", json=incident_payload, headers=headers)
    if resp.status_code == 201:
        incident_data = resp.json()
        incident_id = incident_data['id']
        print(f"Incident created (GATHERING_EVIDENCE): {incident_data}")
        
        # Now upgrade state to ACTIVE_SOS to trigger Twilio
        print("\n--- Upgrading Incident to ACTIVE_SOS ---")
        # In the route: @router.put("/{incident_id}/state?new_state=ACTIVE_SOS")
        # Wait, the route is put("/{incident_id}/state") and accepts new_state as query param or body?
        # new_state is a query param since it's just 'new_state: IncidentState' and no Pydantic model.
        resp2 = requests.put(f"{BASE_URL}/incidents/{incident_id}/state?new_state=ACTIVE_SOS", headers=headers)
        if resp2.status_code == 200:
            print(f"Incident state updated: {resp2.json()}")
        else:
            print(f"Failed to update state: {resp2.status_code}, {resp2.text}")
    else:
        print(f"Failed to create incident: {resp.status_code}, {resp.text}")


    # 3. Upload Audio Evidence
    print("\n--- 3. Uploading Audio Evidence ---")
    evidence_payload = {
        "evidence_type": "audio",
        "file_uri": "s3://mock-bucket/dummy-audio.wav"
    }
    resp = requests.post(f"{BASE_URL}/evidence/", json=evidence_payload, headers=headers)
    if resp.status_code == 201:
        print(f"Evidence logged: {resp.json()}")
    else:
        print(f"Failed to log evidence: {resp.status_code}, {resp.text}")
    print("\n--- 4. Testing Burn Protocol ---")
    resp_burn = requests.post(f"{BASE_URL}/incidents/{incident_id}/burn", headers=headers)
    if resp_burn.status_code == 200:
        print(f"Burn Protocol Triggered: {resp_burn.json()}")
    else:
        print(f"Failed to trigger burn protocol: {resp_burn.status_code}, {resp_burn.text}")

    print("\n--- 5. Testing Sync Job ---")
    sync_payload = {"batch_id": f"batch_{int(time.time())}", "total_items": 10}
    resp_sync = requests.post(f"{BASE_URL}/sync/", json=sync_payload, headers=headers)
    if resp_sync.status_code == 201:
        sync_job = resp_sync.json()
        print(f"Sync Job Created: {sync_job}")
        
        sync_id = sync_job['id']
        sync_update = {"uploaded_items": 10, "failed_items": 0}
        resp_sync_update = requests.put(f"{BASE_URL}/sync/{sync_id}", json=sync_update, headers=headers)
        if resp_sync_update.status_code == 200:
            print(f"Sync Job Updated (Completed): {resp_sync_update.json()}")
        else:
            print(f"Failed to update sync job: {resp_sync_update.status_code}")
    else:
        print(f"Failed to create sync job: {resp_sync.status_code}, {resp_sync.text}")

    print("\nTests complete. Check the server logs (uvicorn) to see Twilio and Gemini mock outputs.")
if __name__ == "__main__":
    run_tests()
