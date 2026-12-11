const { cuboid, roundedCuboid, cylinder } = require("@jscad/modeling").primitives;
const { subtract } = require("@jscad/modeling").booleans;
const { rotateY, translate } = require("@jscad/modeling").transforms;
const { degToRad } = require("@jscad/modeling").utils;
const { colorize, colorNameToRgb } = require("@jscad/modeling").colors;

const main = () => {
    const box = roundedCuboid({ size: [132.4, 132.4, 38], roundRadius: 0.5, center: [0, 0, 4] });
    const boxInside = cuboid({ size: [128.4, 128.4, 38], center: [0, 0, 4] });
    const rotatedHole = rotateY(degToRad(90), cylinder({ radius: 5, height: 25 }));
    const translatedHole = translate([55, 57, -5.5], rotatedHole);

    const bottom = roundedCuboid({
        size: [132.4, 132.4, 11],
        roundRadius: 0.5,
        center: [0, 0, -18]
    });
    const slotCutout = cuboid({ size: [126, 132, 6], center: [0, 2, -17.5] });
    const boxCutout = cuboid({ size: [120, 120, 13], center: [0, 0, -18] });

    const insert = colorize(
        colorNameToRgb("fuchsia"),
        cuboid({ size: [125, 127.4, 4], center: [0, 150, -17.5] })
    );
    
    return [
        subtract(box, boxInside, slotCutout, translatedHole),
        subtract(bottom, slotCutout, boxCutout),
        insert,
    ];
};

module.exports = { main };
