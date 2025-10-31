from fastapi import FastAPI, HTTPException

#run - uvicorn main:app --reload
app = FastAPI()

users = [
    {"id": 1, "name": "Kamlesh"},
    {"id": 2, "name": "Rahul"}
]

@app.get("/users")
def get_users():
    return users

@app.get("/users/{user_id}")
def get_user(user_id: int):
    for user in users:
        if user["id"] == user_id:
            return user
    raise HTTPException(status_code=404, detail="User not found")

@app.post("/users")
def create_user(user: dict):
    user["id"] = len(users) + 1
    users.append(user)
    return {"message": "User created successfully", "user": user}

@app.put("/users/{user_id}")
def update_user(user_id: int, updated_user: dict):
    for user in users:
        if user["id"] == user_id:
            user.update(updated_user)
            return {"message": "User updated successfully", "user": user}
    raise HTTPException(status_code=404, detail="User not found")

@app.delete("/users/{user_id}")
def delete_user(user_id: int):
    for user in users:
        if user["id"] == user_id:
            users.remove(user)
            return {"message": "User deleted successfully"}
    raise HTTPException(status_code=404, detail="User not found")
