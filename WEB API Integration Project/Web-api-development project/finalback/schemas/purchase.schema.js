module.exports = {
    "$schema": "http://json-schema.org/draft-04/schema#",
    "id": "/purchase",
    "title": "Purchase",
    "description": "Purchase Order",
    "type": "object",

    "properties":{
        "delivery_date": {
            "description": "Delivery Order",
            "type": "string"
        },
        "delivery_address": {
            "description": "Delivery Address",
            "type": "string"
        },
        "purchase_id": {
            "description": "Purchase ID",
            "type": "integer",
            "minimum": 0
        },
        "user_id": {
            "description": "User ID",
            "type": "integer",
            "minimum": 0
        },
    },
    "required": ["user_id", "delivery_date", "delivery_address"]
}