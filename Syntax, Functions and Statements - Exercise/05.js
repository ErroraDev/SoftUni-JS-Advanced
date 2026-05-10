function solve(steps, footprintLength, speedKmH) {

    let totalDistanceMeters = steps * footprintLength;
    let speedMS = speedKmH * 1000 / 3600;
    let walkingTimeSeconds = totalDistanceMeters / speedMS;
    
    let numberOfBreaks = Math.floor(totalDistanceMeters / 500);
    let breakTimeSeconds = numberOfBreaks * 60;
    
    let totalTimeSeconds = walkingTimeSeconds + breakTimeSeconds;
    
    let hours = Math.floor(totalTimeSeconds / 3600);
    let minutes = Math.floor((totalTimeSeconds % 3600) / 60);
    let seconds = Math.floor(totalTimeSeconds % 60);
    
    let formattedHours = String(hours).padStart(2, '0');
    let formattedMinutes = String(minutes).padStart(2, '0');
    let formattedSeconds = String(seconds).padStart(2, '0');
    
    console.log(`${formattedHours}:${formattedMinutes}:${formattedSeconds}`);
}

solve(4000, 0.60, 5);
