import json

def clean_json_response(response_text: str):
    response_text = response_text.strip()

    if "```" in response_text:
        response_text = response_text.split("```")[1]

    return json.loads(response_text)