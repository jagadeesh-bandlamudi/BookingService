// Import amqplib to connect with RabbitMQ
const amqplib = require('amqplib');

// Import RabbitMQ URL and Exchange Name from serverConfig
const { MESSAGE_BROKER_URL, EXCHANGE_NAME } = require('../config/serverConfig');

// Function to create a RabbitMQ channel
const createChannel = async () => {
    try {
        // Connect to RabbitMQ server using the URL
        const connection = await amqplib.connect(MESSAGE_BROKER_URL);

        // Create a channel using the established connection
        const channel = await connection.createChannel();

        // Create or verify a direct exchange
        await channel.assertExchange(EXCHANGE_NAME, 'direct', false);

        // Return the channel so it can be used to send or receive messages
        return channel;

    } catch (error) {
        
        throw error;
    }
}


// Function to subscribe and receive messages from RabbitMQ
const subscribeMessage = async (channel, service, binding_key) => {
    try {
        // Create or check the application queue
        const applicationQueue = await channel.assertQueue('REMINDER_QUEUE');

        // Bind the queue with the exchange using the binding key
        channel.bindQueue(applicationQueue.queue, EXCHANGE_NAME, binding_key);

        // Consume messages from the queue
        channel.consume(applicationQueue.queue, msg => {

            // Log received message
            console.log('received data');
            console.log(msg.content.toString());

            // Convert message content into JSON object
            const payload = JSON.parse(msg.content.toString());

            // Check whether the message belongs to DEMO_SERVICE
            if (payload.service == 'DEMO_SERVICE') {

                // Log service execution
                console.log('Call demo service');

                // Call testingQueue function from the service layer
                service.testingQueue(payload);
            }

            // Acknowledge the message after processing
            channel.ack(msg);
        });

    } catch (error) {
        // Handle errors
        throw error;
    }
};

// Function to publish a message to RabbitMQ
const publishMessage = async (channel, binding_key, message) => {
    try {
        // Check whether the queue exists or create it
        await channel.assertQueue('REMINDER_QUEUE');

        // Publish the message to the exchange
        // EXCHANGE_NAME specifies the exchange
        // binding_key specifies the routing key
        // Buffer.from() converts the message into a Buffer
        channel.publish(
            EXCHANGE_NAME,
            binding_key,
            Buffer.from(message)
        );

    } catch (error) {
        // Throw the error if publishing fails
        throw error;
    }
}

module.exports = {
    createChannel,
    subscribeMessage,
    publishMessage
}