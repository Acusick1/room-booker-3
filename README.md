# room-booker

Meeting room bookings for the office. Stops two people ending up in the same room
at the same time.

## Usage

    node src/cli.js rooms
    node src/cli.js book fern 2027-01-11 10:00 11:00 "Sam Okafor"
    node src/cli.js day 2027-01-11
    node src/cli.js free 2027-01-11 14:00 15:00 6

Bookings are saved to `bookings.json` in the current folder. Set `BOOKINGS_FILE`
to keep them somewhere else.

Times are office local time, on the quarter hour, between 08:00 and 19:00.
A booking that ends at 11:00 does not clash with one that starts at 11:00.

## Tests

    npm test
