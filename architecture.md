1. Backend Folder - 
    Auth service port 8001
    chat port 8002
    agent port 8003 

    They be communicate with frontend through gateaway.

2. Frontend -> Backend -> 
            { 
            [Gateaway -> 
            8001, 8002, 8003], 

            [Shared eg. redis]
            }


