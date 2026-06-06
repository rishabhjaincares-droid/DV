import urllib.request
import os

screens = [
    {
        "name": "vault_dashboard",
        "image": "https://lh3.googleusercontent.com/aida/AP1WRLvTMxSRL8QHLYmHGeB_yJHfGUODqn9SbG7pN-CFC_hUGt623niQLlZ-nNaK3cWHt_RcGwsswJWLBRfqGVhZa_tR7RxsAsJo6xWQCGLZxtRYbU3jSx3qvwrJ8Bhq1X-tnvzP4tLEEFaf6BYAonPtJ0z4daa3ZgtvouiaNv1SbyLfzQ08LYt7zVdoNHGaqW9JZXCv-m7q7M5PgA9bsv6HcILtckz0Kex_-tK0_-Rq0WHBYYJifdiPfA38Zw4d",
        "html": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzQwMGU0ZGYxNjkwNzRhZDRiODBhZjBjMDk1MGQzMzJjEgsSBxCy6qHzqQcYAZIBJAoKcHJvamVjdF9pZBIWQhQxMjkzMzg4MzY1MTk0Njg5NDUyNQ&filename=&opi=89354086"
    },
    {
        "name": "daily_notes_decoy",
        "image": "https://lh3.googleusercontent.com/aida/AP1WRLsAMJgvTQwdWfqo3DpQHuuRGYTT6r3wi9EIp7lthIJchqRFUxAbHQWVwcLHCN4atBsrGwWVJb3Y1c6crJzsjPLFa9XfVrcrepMQ4zISYkTIv5dUvx0WOswIgJeHT894hd6rXKdssZ-1M47OUi_rZPqZcTtQO1pXkZ3hIh0DNmftiNeLSCzXdMbKuiKDgE0YfwghtPZlAXymjLOvf-5ewygzFubVePh9gU2DxllPX5ugcuiBwBeUmAAik-tM",
        "html": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzUzZmRmMGRkMTBlOTQ4ZjA4MjU2ZmU1OWJiMWUzMGU5EgsSBxCy6qHzqQcYAZIBJAoKcHJvamVjdF9pZBIWQhQxMjkzMzg4MzY1MTk0Njg5NDUyNQ&filename=&opi=89354086"
    },
    {
        "name": "pin_verification",
        "image": "https://lh3.googleusercontent.com/aida/AP1WRLvf1YmPv6s6-yUJNpAa8rH5CkbZ2-3VJu0R0kk2wFyICxBkjzZjA8WwXPsxU-vqDaLnSjZpylpxseAKicS4t3lX0Cc880L8cMatxNqLOpJLt5Qu0_9pYLVG3SrBK3BNAPRCsPccpEnFPHMrz7DzjlHFFE310atlOli-To8xry6wVOGgNO8FcAfe6HXaDDyXPz6nEcUV8SdXCF1zGaZ7LRtHWrDgjPQrexAzZacFGWcMiLZ5EUYrhNcayiAn",
        "html": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzI0ODI5MjAwZWQyOTQzMjRiYzAxMzI2YTU0NzRlMmQ1EgsSBxCy6qHzqQcYAZIBJAoKcHJvamVjdF9pZBIWQhQxMjkzMzg4MzY1MTk0Njg5NDUyNQ&filename=&opi=89354086"
    },
    {
        "name": "sos_activation",
        "image": "https://lh3.googleusercontent.com/aida/AP1WRLsiKXrbhbPP77sVbRkpdJGZ0lOV_L8mbjV-2IUAFUqJcgs2t2-5Rc5zC6Tm49LEYX82LPvoQvPos116FjwwR6JxnMSGmHAa0_hQyw6_xwDuHoJQKewf4BE0lShQQpWaIDV0X4_MgxJFJpZxXrgWEwuBvfCrx9ZAafKKbmZBs_E7vhNOtekf6kpVwXH_SaeXPXpIds5mOh8RwDCNZdD9NCG4jBvPDbXa8srLMUOYKtxnsKrF0NIaq-h8IHk",
        "html": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzdjZGE3YjVjN2MyZTRmMmNhN2E4ZDVmOWE1MGMzMjc5EgsSBxCy6qHzqQcYAZIBJAoKcHJvamVjdF9pZBIWQhQxMjkzMzg4MzY1MTk0Njg5NDUyNQ&filename=&opi=89354086"
    },
    {
        "name": "evidence_hub",
        "image": "https://lh3.googleusercontent.com/aida/AP1WRLt8zLkHtC_Yw62anJ_jU4dxSHBj-K1yoi7Z0QT8tJaOuLoP7rqaZlB96ePui02azaeuAhOh6R_iD5wZcDS4EoNhOZFftJsyUBWwhonraia77fAanq1ds5yFZwFvCmheUCVStPCRgK2zwpvRg6oXscVvP7rdG0NnyrDFTCnruuMv8rbpsZyD4RkUrO7x2DNdYXs9lLMmv3BnLcQWKJxASk2enFUTENnZUMzCq6xApOaeu2avpYSXkfHeRoI",
        "html": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sX2E4NjAwZmVmOTE4YjQxOWM5N2U0M2FmOTA0M2FkOWU1EgsSBxCy6qHzqQcYAZIBJAoKcHJvamVjdF9pZBIWQhQxMjkzMzg4MzY1MTk0Njg5NDUyNQ&filename=&opi=89354086"
    },
    {
        "name": "audio_recording",
        "image": "https://lh3.googleusercontent.com/aida/AP1WRLvYVKE5GCbWgdmbug5UsjqS6NEdKerOCOJOz_aLMyJbkTZ8cKvrS0XBtx5cJmk6s3p_MyhhvqC1lgX41sRYDFthqwrnQeRwvsdSoSMxiaSQkYs_SuzeWFAa0xh1FKhIgHTBER1x19OoC1Cc171sYGmkm66f_7ymHyBFYLCBW1qW7-RptCyZq3kRWizFXGlOctXMbMZ53C3GqdZGU0JIGdegVerKnmBGkefiujrZl-zX0f9VqXrr6piEo9-5",
        "html": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sX2NmYTg5OGY3NWUwZTQxNzhhYTRhY2UzNTEyZDU0M2QxEgsSBxCy6qHzqQcYAZIBJAoKcHJvamVjdF9pZBIWQhQxMjkzMzg4MzY1MTk0Njg5NDUyNQ&filename=&opi=89354086"
    },
    {
        "name": "photo_evidence",
        "image": "https://lh3.googleusercontent.com/aida/AP1WRLvMdIjvi1j2_dWyElDWSxqIHFqx9G3T4ugb_MVs5A6JglG8l4AX_mGJIey4HpcGxlYS_FqlRR0pVq3cyZ_OqbMmZGaYo1TJGAePguV_SHukop9qyw6g6vru5oMEl--rKABeXeE23uRLZ_LKYvk766KFTora8lJ4dXphrvoMkYjo-aIswIje_wPkGnv5EvSOqrD8zucnNxQq4ogkazfbDJWWX1JbqeKceVKtbUktJa28ABRu4FUXOtw2Yk0y",
        "html": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzYyODEzNjdlYTUzZjQwYjY4ZjQ5NGQxMDBlNzhiYjk5EgsSBxCy6qHzqQcYAZIBJAoKcHJvamVjdF9pZBIWQhQxMjkzMzg4MzY1MTk0Njg5NDUyNQ&filename=&opi=89354086"
    }
]

# Ensure stitch_screens directory exists
os.makedirs("stitch_screens", exist_ok=True)

print(f"Downloading {len(screens)} screens...")
for screen in screens:
    name = screen["name"]
    print(f"Processing {name}...")
    
    # Download image
    img_path = f"stitch_screens/{name}.png"
    urllib.request.urlretrieve(screen["image"], img_path)
    print(f"  - Downloaded {img_path}")
    
    # Download HTML
    html_path = f"stitch_screens/{name}.html"
    urllib.request.urlretrieve(screen["html"], html_path)
    print(f"  - Downloaded {html_path}")

print("All downloads completed!")
