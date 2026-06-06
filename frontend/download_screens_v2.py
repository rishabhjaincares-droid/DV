import urllib.request
import os

os.makedirs('d:/risha/QH/frontend/stitch_screens_v2', exist_ok=True)

urls = {
    "trusted_contacts.html": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2VkY2Y1ZTVkZWMxNDRiODViYWFkNmY4NDRlMTQ1YTA5EgsSBxCy6qHzqQcYAZIBIwoKcHJvamVjdF9pZBIVQhMyNjcwNzQxMDIxMjk5MDE0OTk2&filename=&opi=89354086",
    "sync_center.html": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2I1ZDllMTE4ZTg4ZjRlYjBhYjMxNDg0ZjdkMTBkODNlEgsSBxCy6qHzqQcYAZIBIwoKcHJvamVjdF9pZBIVQhMyNjcwNzQxMDIxMjk5MDE0OTk2&filename=&opi=89354086",
    "safety_resources.html": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzU3Mzk4Yjg4NThiMTQ5ZTNhOWNlOTM2ZDgwMDM4YzU0EgsSBxCy6qHzqQcYAZIBIwoKcHJvamVjdF9pZBIVQhMyNjcwNzQxMDIxMjk5MDE0OTk2&filename=&opi=89354086",
    "settings.html": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2YyNjgwZWMwYzU5ZDRkY2Y4YWViMzZkZTcwMzdkZDE2EgsSBxCy6qHzqQcYAZIBIwoKcHJvamVjdF9pZBIVQhMyNjcwNzQxMDIxMjk5MDE0OTk2&filename=&opi=89354086",
    "text_note.html": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2Q1MWJiNmZhOTA1MjQ2MTM4OTg0ODRmYTgyM2RmMTcyEgsSBxCy6qHzqQcYAZIBIwoKcHJvamVjdF9pZBIVQhMyNjcwNzQxMDIxMjk5MDE0OTk2&filename=&opi=89354086",
    "photo_evidence.html": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzQ5YjRlOWI5MDJjNzQxMGI4ZDgyYjllZTYxZjRmNjgxEgsSBxCy6qHzqQcYAZIBIwoKcHJvamVjdF9pZBIVQhMyNjcwNzQxMDIxMjk5MDE0OTk2&filename=&opi=89354086",
    "evidence_hub.html": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzQ5MjVlY2JmN2YxOTQ2ZWJhMzNjZjA2MGU5Y2ZkNmUzEgsSBxCy6qHzqQcYAZIBIwoKcHJvamVjdF9pZBIVQhMyNjcwNzQxMDIxMjk5MDE0OTk2&filename=&opi=89354086",
    "audio_recording.html": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2JhZGRmYTgwMTU4NzRiMTBiMzgyMGRkZTc3NzZmMTViEgsSBxCy6qHzqQcYAZIBIwoKcHJvamVjdF9pZBIVQhMyNjcwNzQxMDIxMjk5MDE0OTk2&filename=&opi=89354086",
    "decoy_vault.html": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzY2ZTMxZTNlNzBjNTQwNmU5NTliM2Y3NGRlY2Q0NTlmEgsSBxCy6qHzqQcYAZIBIwoKcHJvamVjdF9pZBIVQhMyNjcwNzQxMDIxMjk5MDE0OTk2&filename=&opi=89354086",
    "vault_dashboard.html": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2FhOGVjOGFiYjY0MjQxNjk5OTgxYWNiODQ4ZmE3NGY5EgsSBxCy6qHzqQcYAZIBIwoKcHJvamVjdF9pZBIVQhMyNjcwNzQxMDIxMjk5MDE0OTk2&filename=&opi=89354086",
    "sos_activation.html": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzk1MjdlNzFhMDkyMzQ3YTg5ZTUwNjM3YmViZjNiYmQ1EgsSBxCy6qHzqQcYAZIBIwoKcHJvamVjdF9pZBIVQhMyNjcwNzQxMDIxMjk5MDE0OTk2&filename=&opi=89354086",
    "keypad_verification.html": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzllZWZmMjIxOGNjOTQ2NmM4NTBlMjMzMzZiZjI3MmNlEgsSBxCy6qHzqQcYAZIBIwoKcHJvamVjdF9pZBIVQhMyNjcwNzQxMDIxMjk5MDE0OTk2&filename=&opi=89354086",
    "decoy_vault_settings.html": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzk4Y2EyNmM0NzZiYTQ2YjFhZThjNWUzNmYzMGFlNGRhEgsSBxCy6qHzqQcYAZIBIwoKcHJvamVjdF9pZBIVQhMyNjcwNzQxMDIxMjk5MDE0OTk2&filename=&opi=89354086",
    "secure_settings_updated_pin.html": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2VmNDUyMGExMTA3ODQ4NWI4M2E0ODQwNWRiYTRlNjYwEgsSBxCy6qHzqQcYAZIBIwoKcHJvamVjdF9pZBIVQhMyNjcwNzQxMDIxMjk5MDE0OTk2&filename=&opi=89354086"
}

for name, url in urls.items():
    print(f"Downloading {name}...")
    try:
        urllib.request.urlretrieve(url, f"d:/risha/QH/frontend/stitch_screens_v2/{name}")
        print(f"Successfully downloaded {name}")
    except Exception as e:
        print(f"Failed to download {name}: {e}")
