var APP_DATA = {
  "scenes": [
    {
      "id": "0-foyer",
      "name": "Foyer",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.37916830840582527,
          "pitch": 0.14716183202574484,
          "rotation": 4.71238898038469,
          "target": "3-office-1"
        },
        {
          "yaw": 0.1712985453126592,
          "pitch": 0.008464393617586552,
          "rotation": 1.5707963267948966,
          "target": "1-live-studio"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-live-studio",
      "name": "Live Studio",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -3.0220559271589025,
          "pitch": 0.13561165256647456,
          "rotation": 0,
          "target": "0-foyer"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-manager-room",
      "name": "Manager Room",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 3.1141806378048855,
          "pitch": 0.20830545785922894,
          "rotation": 0,
          "target": "3-office-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-office-1",
      "name": "Office 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.3374074756073426,
          "pitch": 0.07204292166506399,
          "rotation": 0,
          "target": "2-manager-room"
        },
        {
          "yaw": -2.7715736295538598,
          "pitch": 0.08385372264351254,
          "rotation": 0,
          "target": "0-foyer"
        },
        {
          "yaw": 0.0022179449037711407,
          "pitch": 0.0818374884441333,
          "rotation": 0,
          "target": "4-office-2a"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-office-2a",
      "name": "Office 2A",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.1215299697556329,
          "pitch": 0.06602983964868869,
          "rotation": 0,
          "target": "5-office-2b"
        },
        {
          "yaw": 0.7034845535386438,
          "pitch": 0.1512416748725638,
          "rotation": 1.5707963267948966,
          "target": "3-office-1"
        },
        {
          "yaw": 1.3014839894016177,
          "pitch": 0.07208737762702633,
          "rotation": 0,
          "target": "0-foyer"
        },
        {
          "yaw": 2.004214913005679,
          "pitch": 0.05500288634921091,
          "rotation": 1.5707963267948966,
          "target": "2-manager-room"
        },
        {
          "yaw": -0.835937155941771,
          "pitch": 0.11312739572977115,
          "rotation": 4.71238898038469,
          "target": "6-office-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-office-2b",
      "name": "Office 2B",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.12153005784858806,
          "pitch": 0.06602979475976056,
          "rotation": 0,
          "target": "4-office-2a"
        },
        {
          "yaw": 0.7073461551927398,
          "pitch": 0.1524019605261664,
          "rotation": 7.853981633974483,
          "target": "3-office-1"
        },
        {
          "yaw": 1.2883710798209194,
          "pitch": 0.046241936824742425,
          "rotation": 0,
          "target": "0-foyer"
        },
        {
          "yaw": 2.015312422110119,
          "pitch": 0.032421327548121326,
          "rotation": 1.5707963267948966,
          "target": "2-manager-room"
        },
        {
          "yaw": -0.86262108211222,
          "pitch": 0.11896087625021146,
          "rotation": 4.71238898038469,
          "target": "6-office-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-office-3",
      "name": "Office 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.011024389918091515,
          "pitch": 0.10618027743629277,
          "rotation": 0,
          "target": "7-meeting-room-a"
        },
        {
          "yaw": -0.26448167957822655,
          "pitch": 0.11099426712874916,
          "rotation": 4.71238898038469,
          "target": "9-pantry"
        },
        {
          "yaw": -0.4855592360361136,
          "pitch": 0.18855207833434662,
          "rotation": 4.71238898038469,
          "target": "10-multimedia-room"
        },
        {
          "yaw": -3.047875929495534,
          "pitch": 0.11463293448595557,
          "rotation": 0,
          "target": "3-office-1"
        },
        {
          "yaw": -2.458912169749592,
          "pitch": 0.17527408720099835,
          "rotation": 1.5707963267948966,
          "target": "4-office-2a"
        },
        {
          "yaw": -2.569205920423025,
          "pitch": 0.07244028903493138,
          "rotation": 1.5707963267948966,
          "target": "2-manager-room"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-meeting-room-a",
      "name": "Meeting Room A",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.019982557480441088,
          "pitch": 0.0221976920172402,
          "rotation": 0,
          "target": "8-meeting-room-b"
        },
        {
          "yaw": -3.1232115098014077,
          "pitch": 0.19655939891997676,
          "rotation": 0,
          "target": "6-office-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-meeting-room-b",
      "name": "Meeting Room B",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.02442150158830181,
          "pitch": 0.03328642735279885,
          "rotation": 0,
          "target": "7-meeting-room-a"
        },
        {
          "yaw": 3.1012838949230357,
          "pitch": 0.2058322483414372,
          "rotation": 0,
          "target": "6-office-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-pantry",
      "name": "Pantry",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.4327822567664557,
          "pitch": 0.1308054391170934,
          "rotation": 0,
          "target": "6-office-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-multimedia-room",
      "name": "Multimedia Room",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 3.052520531575878,
          "pitch": 0.24961694990041217,
          "rotation": 0,
          "target": "6-office-3"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
