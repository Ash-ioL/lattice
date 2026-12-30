export class Telemetry {
    static entries = {
        "conways/size": 50,
        "conways/interval": 50,
        "conways/paused": false,
        "conways/maxUpdates": 100,
        "conways/autoReset": false,
        "maze/interval": 2,
        "maze/size": 50,
        "circ-maze/levels": 7,
        "circ-maze/interval": 2,
        "bridson/grid-size": 200,
        "cursor/size": 1,
        "cursor-bar/grabbing": false,
    };
    static setDefault() {
        Telemetry.entries = {
            "conways/size": 50,
            "conways/interval": 50,
            "conways/paused": false,
            "conways/maxUpdates": 100,
            "conways/autoReset": false,
            "maze/interval": 2,
            "maze/size": 50,
            "circ-maze/levels": 7,
            "circ-maze/interval": 2,
            "bridson/grid-size": 200,
            "cursor/size": 1,
            "cursor-bar/grabbing": false,
        };
    }
}
//# sourceMappingURL=telemetryManager.js.map