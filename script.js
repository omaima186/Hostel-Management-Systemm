function assignRoom(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let room = document.getElementById("room").value;

    document.getElementById("msg").innerHTML =
        name + " assigned to Room " + room;
}

function checkoutRoom(event) {
    event.preventDefault();

    let room = document.getElementById("roomNo").value;

    document.getElementById("msg").innerHTML =
        "Room " + room + " is now vacant";
}