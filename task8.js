// TASK 8: MOVIE TICKET BOOKING

console.log("\n--- Movie Ticket Booking ---");


const bookedSeats =[];

function bookSeat(seatNumber){
    if(bookedSeats.includes(seatNumber)){
        return ` Seat  ${seatNumber} is already booked.`;
    }
    bookedSeats.push(seatNumber);

      return `Seat ${seatNumber} booked successfully!`;

    }

    function checkAvailability(seatNumber) {
  return !bookedSeats.includes(seatNumber);
}

    function printBookedSeats(){
        console.log("All Booked Seats");
        for(let i=0;i<bookedSeats.length;i++){
            console.log(`-Seat ${bookedSeats[i]}`);
        }
    }
    bookSeat(4);
    bookSeat(7);
    console.log("Is seat 4 available? :",checkAvailability(4));
        printBookedSeats();
