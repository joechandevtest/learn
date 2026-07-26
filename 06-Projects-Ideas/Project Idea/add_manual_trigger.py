import requests

url = "http://192.168.2.118:5678/api/v1/workflows/TEacGId7sviZfnXl"
headers = {
    "X-N8N-API-KEY": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxYmU4MGQ4NS0yMjllLTRjYzAtODVkYS1kNjA5MWZjZGU3ZTAiLCJpc3MiOiJuOG4iLCJhdWQiOiJwdWJsaWMtYXBpIiwiaWF0IjoxNzc0ODQ4MjQzfQ.AAnp-qbFbOo9Ni0fOhTPuAXqUP1ZAVC57IhuvR9TRy0",
    "Content-Type": "application/json"
}

# 1. Fetch current workflow
response = requests.get(url, headers=headers)
if response.status_code != 200:
    print(f"Error fetching workflow: {response.status_code}")
    print(response.text)
    exit(1)

workflow = response.json()

# 2. Add manual trigger node
nodes = workflow.get("nodes", [])
allowed_node_keys = {"id", "name", "type", "typeVersion", "position", "parameters", "credentials", "alwaysOutputData"}

# Check if manual trigger already exists
manual_trigger_exists = False
for node in nodes:
    if node.get("type") == "n8n-nodes-base.manualTrigger":
        manual_trigger_exists = True
        break

if not manual_trigger_exists:
    manual_trigger = {
        "parameters": {},
        "id": "manual-trigger-node",
        "name": "When clicking \"Execute Workflow\"",
        "type": "n8n-nodes-base.manualTrigger",
        "typeVersion": 1,
        "position": [112, 120]
    }
    nodes.append(manual_trigger)
    print("Added manual trigger node definition.")

# 3. Add connection from manual trigger to WordPress Check Duplicate
connections = workflow.setdefault("connections", {})
connections["When clicking \"Execute Workflow\""] = {
    "main": [
        [
            {
                "node": "WordPress Check Duplicate",
                "type": "main",
                "index": 0
            }
        ]
    ]
}
print("Connected manual trigger to WordPress Check Duplicate.")

# Clean internal keys for all nodes
for node in nodes:
    keys_to_remove = [k for k in node.keys() if k not in allowed_node_keys]
    for k in keys_to_remove:
        del node[k]

# 4. Clean read-only/unneeded fields for update payload
update_payload = {
    "name": workflow.get("name"),
    "settings": workflow.get("settings"),
    "nodes": nodes,
    "connections": connections
}

# 5. PUT updated workflow back
update_response = requests.put(url, headers=headers, json=update_payload)
print(f"Update STATUS: {update_response.status_code}")
if update_response.status_code != 200:
    print(update_response.text)
else:
    print("Workflow updated successfully with manual trigger!")
