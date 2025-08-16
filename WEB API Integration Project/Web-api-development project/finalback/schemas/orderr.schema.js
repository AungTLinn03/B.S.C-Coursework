module.exports = {
    "$schema": "http://json-schema.org/draft-04/schema#",
    "id": "/orderr",
    "title": "Orderr",
    "description": "Book Order",
    "type": "object",

    "properties":{
        "order_quantity": {
            "description": "Order Quantity",
            "type": "integer",
            "minimum":0
        },
        "order_id": {
            "description": "User Order ID",
            "type": "integer",
            "minimum": 0
        },
        "book_id": {
            "description": "Book ID",
            "type": "integer",
            "minimum": 0
        },
        "purchase_id": {
            "description": "Purchase ID",
            "type": "integer",
            "minimum": 0
        },
    },
    "required": ["book_id", "purchase_id", "order_quantity"]
}