const mqtt = require('mqtt');
const brokerURL = 'mqtt://test.mosquitto.org/'

const client = mqtt.connect(brokerURL);

const topic1 = 'factory/line1/cnc1/temperature';

const topic2 = 'factory/line1/cnc1/vibration';

client.on('connect', () => {
    console.log("Connected to broker")

    setInterval(() => {

        const temp = (50 + Math.random() *10).toFixed(2);
        const vibrate = ( .2 + Math.random()*.1).toFixed(3);


        client.publish(topic1, temp);
        console.log("Tempt data", temp);
        client.publish(topic2,vibrate);
        console.log("Vibration data ", vibrate);

    }, 2000)
})