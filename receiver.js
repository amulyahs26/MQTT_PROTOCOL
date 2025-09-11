const mqtt = require('mqtt');
const brokerUrl = 'mqtt://test.mosquitto.org/'

const client = mqtt.connect(brokerUrl);

const topics =[
    'factory1/lines1/cnc1/temperature',
    'factory1/line1/cnc1/vibration'
]
client.on('connect', () => {
    console.log("Conneced to broker")
    client.subscribe(topics, (err) => {
        if(!err){
            console.log("Subscribed to topic")
        } else{
            console.log("failed to subscribe")
        }
    })
})

client.on('message', (topic, message) =>{
    consoel.log("message", message)
    const value = parseFloat(message.toString());
    
    if(topic.includes('temperature')){
        console.log("temp", value)
    }
    if(topic.includes('vibration')){
        console.log("vibrate", value)
    }
})