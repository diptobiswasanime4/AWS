import AWS from "aws-sdk";
import dotenv from "dotenv";

dotenv.config();

AWS.config.update({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: "us-east-1",
});

const s3 = new AWS.S3();
const ec2 = new AWS.EC2();
const iam = new AWS.IAM();
const dynamoDB = new AWS.DynamoDB();

async function listAllBuckets() {
  try {
    const resp = await s3.listBuckets().promise();
    console.log("Bucket list", resp.Buckets);
  } catch (error) {
    console.log("Error listing buckets", error);
  }
}

async function createBucket(bucketName) {
  try {
    const resp = await s3.createBucket({ Bucket: bucketName }).promise();
    console.log("Bucket created", resp);
  } catch (error) {
    console.log("Error creating bucket", error);
  }
}

async function describeInstances() {
  try {
    const resp = await ec2.describeInstances().promise();
    console.log("Instance details", resp.Reservations[0].Instances);
  } catch (error) {
    console.log("Error describing Instance", error);
  }
}

async function getUserDetails() {
  try {
    const resp = await iam.getUser().promise();
    console.log("user details", resp);
  } catch (error) {
    console.log("Error getting user details", error);
  }
}

// createBucket("nodejssdk.bucket5.diptobiswas");
// listAllBuckets();
// describeInstances();
// getUserDetails();
