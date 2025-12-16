import express from 'express';
import { AutoScalingClient, SetDesiredCapacityCommand } from "@aws-sdk/client-auto-scaling";

const app = express();
const port = 9092;

app.listen(port, () => {
    console.log('listening on ', port);
})

app.get('/', (req, res)=>{
    res.send("hello world")   
})

const client = new AutoScalingClient({ region: "eu-north-1", credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY!,
    secretAccessKey: process.env.AWS_ACCESS_SECRET!,
} });

const command = new SetDesiredCapacityCommand({
    AutoScalingGroupName: 'vscode-auto',
    DesiredCapacity: 3
});

const data = await client.send(command);

console.log(data);
