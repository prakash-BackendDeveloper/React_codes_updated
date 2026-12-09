import { add, multiply } from "./math.js";
import { login } from "./auth.js";
import { welcomeMessage } from "./message.js";
import { user } from "./user.js";

console.log(add(10, 5));

console.log(multiply(4, 3));

login(user.name);

console.log(welcomeMessage(user.name));



// Normal Script        	Module Script
// Global scope	        Own scope
// No import/export    	Supports import/export
// Not strict by default	Strict mode automatically
// Executes immediately	Deferred automatically