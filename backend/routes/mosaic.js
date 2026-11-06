import {
    getPuzzle,
    completePuzzle,
    getCompletedPuzzles,
    getLevelsByDifficulty
}
    from "../controllers/mosaicController.js";

export default function (app) {

    app.get(
        "/api/mosaic/levels/:difficulty",
        getLevelsByDifficulty
    );

    app.get(
        "/api/mosaic/completed/:userId",
        getCompletedPuzzles
    );

    app.get(
        "/api/mosaic/:difficulty/:level",
        getPuzzle
    );

    app.post(
        "/api/mosaic/complete",
        completePuzzle
    );
}
