export default class Elevator {
  constructor() {
    this.currentFloor = 0
    this.stops = 0
    this.floorsTraversed = 0
    this.requests = []
    this.riders= []
  }

  dispatch(){
     this.requests.forEach(request => { if(this.riders.length || this.requests.length){ this.goToFloor(request) } })
  }

  goToFloor(person){  
    //check if person is still waiting or already a rider, if not return
    if (!this.requests.includes(person) && !this.riders.includes(person)) {
      return
    }
    //check if elevator hasdropoff or pickup
    this.hasDropoff()
    this.hasPickup()

    //move elevator to the floor of the person requesting
    while(this.currentFloor !== person.currentFloor){
      this.currentFloor < person.currentFloor
        ? this.moveUp()
        : this.moveDown()
      this.hasDropoff()
      this.hasPickup()
    }
    //check if elavator has pickup
    this.hasPickup()

    //move elevator to the floor of the person requesting
    while(this.riders.includes(person)){
      const targetFloor = this.riders[0].dropOffFloor
      while(this.currentFloor !== targetFloor){
        this.currentFloor < targetFloor
        ? this.moveUp()
        : this.moveDown()
        this.hasDropoff()
        this.hasPickup()
      }
    }
  }

  moveUp(){
    this.currentFloor++
    this.floorsTraversed++
  }

  moveDown(){
    if(this.currentFloor > 0){      
      this.currentFloor--
      this.floorsTraversed++
    }
  }

  hasStop(){
    //check if the current floor of the elevator has a pickup or dropoff return true if it does, false if it doesn't
    return (this.requests.some(request => request.currentFloor === this.currentFloor) ||
            this.riders.some(rider => rider.dropOffFloor === this.currentFloor))
  }

  hasPickup(){
    //check pickups at the current floor, if there are any, add them to the riders and remove them from the requests
    const pickups = this.requests.filter(
      p => p.currentFloor === this.currentFloor
    );
    //if there are pickups, add 1 to the stops
    if (pickups.length) this.stops += 1;
    //add pickups to riders
    pickups.forEach(p => {
      this.riders.push(p);
    });
    // remove pickups from requests
    this.requests = this.requests.filter(
      p => p.currentFloor !== this.currentFloor
    );
  }

  hasDropoff(){
    // remaining will hold the riders that are not dropped off at the current floor
     const remaining = [];
    //this will check if any riders need to be dropped off at the current floor, 
    // if they do, add 1 to the stops, if not add them to the remaining array
    this.riders.forEach(p => {
      if (p.dropOffFloor === this.currentFloor) {
        this.stops += 1;
      } else {
        remaining.push(p);
      }
    });

    this.riders = remaining;
  }

  checkReturnToLoby(){
    //check if the elevator should return to the lobby,
    //return true if it should, false if it shouldn't
    const hour = new Date().getHours();
    return this.riders.length === 0 && this.requests.length === 0 && hour < 12;
  }

  returnToLoby(){
    while(this.currentFloor > 0){
      this.moveDown()
    }
  }

  reset(){
    this.currentFloor = 0
    this.stops = 0
    this.floorsTraversed = 0
    this.riders = []
  }
}
