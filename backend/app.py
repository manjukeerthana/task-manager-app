from flask import Flask, jsonify, request
from flask_cors import CORS
import uuid

app = Flask(__name__)
CORS(app)

tasks = []


def find_task(task_id):
    return next((t for t in tasks if t["id"] == task_id), None)


@app.route("/api/tasks", methods=["GET"])
def get_tasks():
    status_filter = request.args.get("status")
    if status_filter and status_filter != "All":
        filtered = [t for t in tasks if t["status"] == status_filter]
        return jsonify(filtered)
    return jsonify(tasks)


@app.route("/api/tasks", methods=["POST"])
def create_task():
    data = request.get_json()

    if not data or not data.get("title", "").strip():
        return jsonify({"error": "Title is required"}), 400

    valid_statuses = ["To Do", "In Progress", "Done"]
    valid_priorities = ["Low", "Medium", "High"]

    status = data.get("status", "To Do")
    priority = data.get("priority", "Medium")

    if status not in valid_statuses:
        return jsonify({"error": f"Status must be one of {valid_statuses}"}), 400
    if priority not in valid_priorities:
        return jsonify({"error": f"Priority must be one of {valid_priorities}"}), 400

    task = {
        "id": str(uuid.uuid4()),
        "title": data["title"].strip(),
        "description": data.get("description", "").strip(),
        "status": status,
        "priority": priority,
    }
    tasks.append(task)
    return jsonify(task), 201


@app.route("/api/tasks/<task_id>", methods=["PUT"])
def update_task(task_id):
    task = find_task(task_id)
    if not task:
        return jsonify({"error": "Task not found"}), 404

    data = request.get_json()
    if not data:
        return jsonify({"error": "Request body is required"}), 400

    if "title" in data:
        if not data["title"].strip():
            return jsonify({"error": "Title cannot be empty"}), 400
        task["title"] = data["title"].strip()

    if "description" in data:
        task["description"] = data["description"].strip()

    valid_statuses = ["To Do", "In Progress", "Done"]
    if "status" in data:
        if data["status"] not in valid_statuses:
            return jsonify({"error": f"Status must be one of {valid_statuses}"}), 400
        task["status"] = data["status"]

    valid_priorities = ["Low", "Medium", "High"]
    if "priority" in data:
        if data["priority"] not in valid_priorities:
            return jsonify({"error": f"Priority must be one of {valid_priorities}"}), 400
        task["priority"] = data["priority"]

    return jsonify(task)


@app.route("/api/tasks/<task_id>", methods=["DELETE"])
def delete_task(task_id):
    task = find_task(task_id)
    if not task:
        return jsonify({"error": "Task not found"}), 404

    tasks.remove(task)
    return jsonify({"message": "Task deleted successfully"})


if __name__ == "__main__":
    app.run(debug=True, port=5000)
