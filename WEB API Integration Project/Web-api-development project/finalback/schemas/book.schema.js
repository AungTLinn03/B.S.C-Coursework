module.exports = {
    "$schema": "http://json-schema.org/draft-04/schema#",
    "id": "/book",
    "title": "Book",
    "description": "An book and literature in the blog",
    "type": "object",

    "properties":{
        "ISBN": {
            "description": "2000",
            "type": "string"
        },
        "title": {
            "description": "Main title of the book and literature",
            "type": "string"
        },
        "description": {
            "description": "This is a good book",
            "type": "string"
        },
        "published_on": {
            "description": "This is a good",
            "type": "string"
        },
        "original_price": {
            "description": "15",
            "type": "integer",
            "minimum": 0
        },
        "image_url": {
            "description": "URL for the main image",
            "type": "uri"
        },
        "author_id": {
            "description": "User ID of the book Author",
            "type": "integer",
            "minimum": 0
        },
        "category_id": {
            "description": "Category ID of the book Category",
            "type": "integer",
            "minimum": 0
        },
    },
    "required": ["author_id", "category_id", "ISBN", "title", "description", "published_on", "original_price", "image_url"]
}