import path from "path";
import * as grpc from "@grpc/grpc-js";
import type { GrpcObject, ServiceClientConstructor } from "@grpc/grpc-js";
import * as protoLoader from "@grpc/proto-loader";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);

const __dirname = path.dirname(__filename);
const packageDefinition = protoLoader.loadSync(
  path.join(__dirname, "../src/message.proto")
);

const personProto = grpc.loadPackageDefinition(packageDefinition);

const PERSONS = [
  {
    name: "shrut",
    age: 21,
  },
];

//@ts-ignore
function addPerson(call, callback) {
  //call is similar to req and callback is similar to res.
  console.log(call);
  let person = {
    name: call.request.name,
    age: call.request.age,
  };
  PERSONS.push(person);
  callback(null, person);
}

//@ts-ignore
function getPersonByName(call, callback) {
  const person = PERSONS.find((p) => p.name === call.request.name);
  callback(null, person);
}

const server = new grpc.Server();

server.addService(
  (personProto.AddressBookService as ServiceClientConstructor).service,
  { addPerson: addPerson, getPersonByName: getPersonByName }
);
server.bindAsync(
  "0.0.0.0:50051",
  grpc.ServerCredentials.createInsecure(),
  () => {
    server.start();
  }
);
