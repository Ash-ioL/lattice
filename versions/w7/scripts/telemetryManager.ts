export class Telemetry {
    static entries: Record<string, any> = {
        "conways/size": 50,
        "conways/interval": 50,
        "conways/paused": false,
        "conways/maxUpdates": 100,
        "conways/autoReset": false,
    };

    static setDefault() {
        Telemetry.entries = {
            "conways/size": 50,
            "conways/interval": 50,
            "conways/paused": false,
            "conways/maxUpdates": 100,
            "conways/autoReset": false,
        };
    }
}