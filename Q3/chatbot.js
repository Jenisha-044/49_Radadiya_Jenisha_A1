function chatbot(message) {
    message = message.toLowerCase();

    if (message.includes("hello")) {
        return "Hello! Welcome to our chatbot.";
    }
    else if (message.includes("course")) {
        return "We provide NodeJS, Java and Python courses.";
    }
    else if (message.includes("fees")) {
        return "Our course fees start from Rs. 5000.";
    }
    else if (message.includes("bye")) {
        return "Goodbye!";
    }
    else {
        return "Sorry, I don't understand.";
    }
}

module.exports = chatbot;