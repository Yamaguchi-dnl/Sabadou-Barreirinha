
import { EventEmitter } from 'events';

// NOTE: This is a Node.js event emitter, but it is isomorphic and will work in the browser.
// Using this instead of a custom implementation saves time and is less error-prone.
export const errorEmitter = new EventEmitter();
