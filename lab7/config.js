// Lab 7: Write your geographic story here.
// Configuration structure inspired by https://github.com/mapbox/storytelling
var config = {
    accessToken: 'pk.eyJ1IjoidnZ2cm9zZTMiLCJhIjoiY211d3o2cWtuMDM4bTJ5b2J1ZzFkbnF5MiJ9.zohqJ3O5rBZqHsdbcDcwnQ', // Use your own public pk. token.
    style: 'mapbox://styles/mapbox/outdoors-v12', // Tried to use satellite imagery; did not load properly, reverted back for now.
    theme: 'light', // light or dark
    showMarkers: true,
    markerColor: '#85465E',
    transitionDuration: 2000, // Milliseconds; try 4000 for a slower flight.
    title: 'The Journey Upstream',
    subtitle: "How roads interrupted a salmon's return to Chico Creek",
    byline: 'Victoria Rose · GEOG 458',
    footer: `Sources: Suquamish Tribe Salmon Recovery; Great Peninsula Conservancy; Washington State Department of Transportation; PACE Engineers.
    Images: WSDOT, PACE Engineers.
    Chum salmon photograph: Paul Vecsei, via Wild Salmon Center.
    Map: Mapbox GL JS.
    Author: Victoria Rose, GEOG 458.`,
    // Chapter locations follow Chico Creek from the estuary upstream.
    chapters: [
        {
            id: 'context',
            label: 'Chico Bay',
            alignment: 'left', // left, right, center, or full
            title: '01. A Journey Begins - Chico Bay',
            image: './images/Chico-Creek-Aerial.jpg',
            imageAlt: 'Aerial view of Chico Creek and its estuary near Chico Bay.',
            description: 'Each autumn, thousands of chum salmon return to the waters of Puget Sound to the freshwater streams where they began their lives. ' + 
            '\n\nAt the mouth of Chico Creek, the freshwater and saltwater meet to create an estuary that provides a safe habitat for the salmon, offering food and shelter. ' + 
            '\n\nChico Creek supports the largest wild chum salmon run in Kitsap County. The Suquamish Tribe has been documenting and protecting this vital watershed for decades. ' + 
            '\n\nBut the journey upstream has not always been an easy one.',
            location: {
                center: [-122.705146, 47.60287], // [longitude, latitude]
                zoom: 13,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo', // flyTo, easeTo, or jumpTo (Step 2)
            onChapterEnter: [], // Optional existing-layer opacity changes (Step 2)
            onChapterExit: []
        },
        {
            id: 'place-one',
            label: 'The Barrier',
            alignment: 'right',
            title: '02. The River Meets the Highway',
            image: './images/Existing-barriers-to-fish-at-SR-3-Chico-Creek.png',
            imageAlt: 'WSDOT map identifying the original fish passage barriers at SR 3 and Chico Way NW.',
            description: `As salmon travel upstream, the natural river path encounters a landscape that has been transformed by roads and highway infrastructure.
            \nFor decades, culverts beneath State Route 3 and its surrounding ramps confined Chico Creek to narrow passages. During high flows, fast moving water could prevent fish from passing. Steep drops at other crossings created additional barriers.
            \nThese structures allowed vehicles to cross the waterway, but interrupted the movement of fish through the watershed.
            \nThe WSDOT map above identifies the barriers that existed along Chico Creek and its tributary before the recent restoration project.`,
            location: {
                center: [-122.70557, 47.60130],
                zoom: 15.5,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'place-two',
            label: 'Restoration',
            alignment: 'left',
            title: '03. Rebuilding the Crossing',
            image: './images/completed-bridge.jpg',
            imageAlt: 'Completed bridge spanning the restored stream corridor at Chico Creek.',
            description: `Restoring Chico Creek required rethinking how the road and river could coexist.
            \nBuilding on earlier restoration efforts led by the Suquamish Tribe and Kitsap County, Washington State Department of Transportation (WSDOT) began a major fish-passage improvement project in 2021.
            Completed in November 2024, the project replaced restrictive crossings with bridges, redesigned highway ramps, and rerouted portions of the creek. According to PACE Engineers, approximately 1,500 feet of stream corridor were restored to an open channel, allowing the creek to flow through a more natural environment.
            \nRather than forcing the creek through infrastructure, the redesigned highway makes room for the creek.`,
            location: {
                center: [-122.70557, 47.60130],
                zoom: 16.5,
                pitch: 40,
                bearing: 20
            },
            mapAnimation: 'flyTo',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'conclusion',
            label: 'Upstream',
            alignment: 'right',
            title: '04. The Journey Continues',
            image: './images/vegetated-stream-channel.jpeg',
            imageAlt: 'Restored stream channel with woody debris, rocks, and growing vegetation.',
            description: `With the highway barriers removed, salmon have improved access to habitat farther upstream.
            \nWSDOT estimates that the project reopened nearly 22 miles of potential fish habitat. In autumn 2024, observers reported an unusually large return of chum salmon to Chico Creek.
            These observations are encouraging, but the recovery of a watershed depends on more than a single crossing. Healthy spawning grounds, connected tributaries, and continued habitat protection remain essential.
            \nThe journey of the salmon reminds us that rivers are connected systems. Restoring one interrupted passage can help reconnect a much larger landscape.`,
            location: {
                center: [-122.7127, 47.5869],
                zoom: 14,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            onChapterEnter: [],
            onChapterExit: []
        }
    ]
};