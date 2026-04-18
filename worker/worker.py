import os
import time
import logging
from dotenv import load_dotenv
from pymongo import MongoClient
from bson import ObjectId
from datetime import datetime

load_dotenv()

# ── Logging ───────────────────────────────────────────────
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(message)s",
)
log = logging.getLogger(__name__)

# ── MongoDB connection ────────────────────────────────────
MONGO_URI  = os.getenv("MONGO_URI", "mongodb://localhost:27017/taskdb")
POLL_DELAY = int(os.getenv("POLL_DELAY_SECONDS", 5))  # how often to check

def connect_mongo():
    client = MongoClient(MONGO_URI)
    db = client.get_default_database()
    log.info("MongoDB connected")
    return db

# ── Core task logic ───────────────────────────────────────
def process_task(task) -> str:
    """
    Replace this with your real business logic.
    task = full MongoDB document
    """
    log.info(f"Processing task: {task['_id']} — {task['title']}")
    time.sleep(3)  # simulate work
    result = f"Task '{task['title']}' completed at {datetime.utcnow().strftime('%Y-%m-%dT%H:%M:%SZ')}"
    return result

def update_task(db, task_id, status: str, result: str = None):
    update = {
        "status": status,
        "updatedAt": datetime.utcnow(),
    }
    if result is not None:
        update["result"] = result

    db.tasks.update_one(
        {"_id": ObjectId(task_id)},
        {"$set": update}
    )
    log.info(f"Task {task_id} → {status}")

# ── Main polling loop ─────────────────────────────────────
def main():
    log.info("Worker started — polling MongoDB for pending tasks...")
    db = connect_mongo()

    while True:
        try:
            # Pick ONE pending task at a time
            # findOneAndUpdate is atomic — prevents two workers grabbing same task
            task = db.tasks.find_one_and_update(
                {"status": "pending"},
                {"$set": {"status": "running", "updatedAt": datetime.utcnow()}},
                sort=[("createdAt", 1)],  # oldest first
                return_document=True,
            )

            if task is None:
                # No pending tasks — wait and check again
                time.sleep(POLL_DELAY)
                continue

            task_id = str(task["_id"])

            try:
                result = process_task(task)
                update_task(db, task_id, "completed", result)
            except Exception as e:
                log.error(f"Task {task_id} failed: {e}")
                update_task(db, task_id, "failed", str(e))

        except Exception as e:
            log.error(f"Worker error: {e} — retrying in 5s")
            time.sleep(5)
            db = connect_mongo()  # reconnect if mongo dropped

if __name__ == "__main__":
    main()