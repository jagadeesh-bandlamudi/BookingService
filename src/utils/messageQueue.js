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

// Function to subscribe to messages from RabbitMQ
const subscribeMessage = async (channel, service, binding_key) => {
    try {
        // Create a queue for receiving messages
        const applicationQueue = await channel.assertQueue('QUEUE_NAME');

        // Bind the queue to the exchange using the binding key
        // This connects the queue with the exchange
        await channel.bindQueue(
            applicationQueue.queue,
            EXCHANGE_NAME,
            binding_key
        );

        // Start consuming messages from the queue
        channel.consume(applicationQueue.queue, msg => {

            // Display a message when data is received
            console.log('received data');

            // Convert the message buffer into a readable string
            console.log(msg.content.toString());

            // Acknowledge the message after successful processing
            // This tells RabbitMQ that the message was received
            channel.ack(msg);
        });

    } catch (error) {
        throw error;
    }
}

// Function to publish a message to RabbitMQ
const publishMessage = async (channel, binding_key, message) => {
    try {
        // Check whether the queue exists or create it
        await channel.assertQueue('QUEUE_NAME');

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