module.exports = {
    "$schema": "http://json-schema.org/draft-04/schema#",
    "id": "/users",
    "title": "Users",
    "description": "Users",
    "type": "object",

    "properties":{
        "first_name": {
            "description": "First Name",
            "type": "string"
        },
        "last_name": {
            "description": "Delivery Address",
            "type": "string"
        },
        "address": {
            "description": "Address",
            "type": "string"
        },
        "phone": {
            "description": "Phone",
            "type": "integer",
            "minimum": 0
        },
        "password": {
            "description": "password",
            "type": "integer",
            "minimum": 0
        },
        "user_id": {
            "description": "User ID",
            "type": "integer",
            "minimum": 0
        },
    },
    "required": ["first_name", "last_name", "address", "phone", "password"]
}