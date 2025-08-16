module.exports = {
    "$schema": "http://json-schema.org/draft-04/schema#",
    "id": "/review",
    "title": "Review",
    "description": "Review Order",
    "type": "object",

    "properties":{
        "rating": {
            "description": "Delivery Order",
            "type": "integer",
            "minimum": 0
        },
        "comment": {
            "description": "Comment",
            "type": "string"
        },
        "review_id": {
            "description": "Review ID",
            "type": "integer",
            "minimum": 0
        },
        "user_id": {
            "description": "User ID",
            "type": "integer",
            "minimum": 0
        },
        "book_id": {
            "description": "Book ID",
            "type": "integer",
            "minimum": 0
        },
    },
    "required": ["user_id", "book_id", "rating", "comment"]
}