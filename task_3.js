// Implementor Interface (Devices)
class Device {
    constructor() { this.volume = 10; }
    increaseVolume() { this.volume++; }
    decreaseVolume() { this.volume--; }
}

class TV extends Device {
    constructor() { super(); this.name = "TV"; }
}

class Speaker extends Device {
    constructor() { super(); this.name = "Speaker"; }
}

// Abstraction (Remotes)
class BasicRemote {
    constructor(device) {
        this.device = device;
    }
    volumeUp() {
        this.device.increaseVolume();
        console.log(`${this.device.name} volume is now ${this.device.volume}`);
    }
    volumeDown() {
        this.device.decreaseVolume();
        console.log(`${this.device.name} volume is now ${this.device.volume}`);
    }
}

class AdvancedRemote extends BasicRemote {
    constructor(device) {
        super(device);
    }
    mute() {
        this.device.volume = 0;
        console.log(`${this.device.name} is muted. Volume is ${this.device.volume}`);
    }
}

// Usage
const tv = new TV();
const speaker = new Speaker();

const basicRemote = new BasicRemote(tv);
basicRemote.volumeUp(); // TV volume is now 11

const advancedRemote = new AdvancedRemote(speaker);
advancedRemote.volumeDown(); // Speaker volume is now 9
advancedRemote.mute();       // Speaker is muted. Volume is 0
console.log("-----------------------------");
console.log("-----------------------------");