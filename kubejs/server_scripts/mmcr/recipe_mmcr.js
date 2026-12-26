const dissolution = [
    ["mekanism:sulfuric_acid", 100, 6],
    ["kubejs:chemical/nitric_acid", 200, 7],
    ["kubejs:chemical/aqua_regia", 500, 8],
]

ServerEvents.recipes(event => {
    // 虚拟龙场
    event.shaped("mmcr:virtual_dragon_space_controller", [
        "CNC",
        "SBS",
        "CGC"
    ], {
        B: "draconicevolution:awakened_draconium_block",
        C: "draconicevolution:awakened_core",
        G: "draconicevolution:grinder",
        N: "#c:nether_stars",
        S: "ae2:singularity"
    }).id("kjs/virtual_dragon_space_controller")
    event.custom({
        type: "mmcr:machine_recipe",
        recipe_pool: "kubejs:virtual_dragon_space",
        tick_time: 100,
        requirements: [
            { type: "minecraft:item", io: "input", item: { item: "minecraft:wither_skeleton_skull" }, count: 3 },
            { type: "minecraft:item", io: "input", item: { item: "minecraft:soul_sand" }, count: 4 },
            { type: "neoforge:energy", io: "input", fe_per_tick: 10000 },
            { type: "minecraft:item", io: "output", stack: { id: "minecraft:nether_star", count: 1 } },
            { type: "minecraft:item", io: "output", stack: { id: "mysticalagradditions:withering_soul", count: 1 } }
        ]
    }).id("kjs/mmcr/nether_star")
    event.custom({
        type: "mmcr:machine_recipe",
        recipe_pool: "kubejs:virtual_dragon_space",
        tick_time: 80,
        requirements: [
            { type: "minecraft:item", io: "input", item: { item: "minecraft:dragon_egg" }, count: 1 },
            { type: "minecraft:item", io: "input", item: { item: "minecraft:end_crystal" }, count: 4 },
            { type: "neoforge:energy", io: "input", fe_per_tick: 12500 },
            { type: "minecraft:item", io: "output", stack: { id: "draconicevolution:dragon_heart", count: 1 } },
            { type: "minecraft:item", io: "output", stack: { id: "mysticalagriculture:dragon_egg_essence", count: 27 } }
        ]
    }).id("kjs/mmcr/dragon_heart")
    // 蒸汽机
    event.shaped("mmcr:steam_machine_controller", [
        "ATA",
        "CGC",
        "ATA"
    ], {
        A: "create:andesite_casing",
        C: "create:copper_casing",
        G: "create:gearbox",
        T: "create:fluid_tank"
    }).id("kjs/steam_machine_controller")
    event.custom({
        type: "mmcr:machine_recipe",
        recipe_pool: "kubejs:steam_machine",
        tick_time: 2,
        requirements: [
            { type: "mekanism:chemical", io: "input", id: "mekanism:steam", amount: 2000 },
            { type: "create:stress", io: "output", rpm: 128, stress: 512 }
        ]
    }).id("kjs/mmcr/steam_to_stress")
    // 矿石溶解室
    event.forEachRecipe({ type: "mekanism:dissolution" }, (recipe) => {
        let data = recipe.json
        let input = data.get("item_input")
        let result = data.get("output").get("id")
        // 过滤配方
        if (input.has("tag")) {
            let from = input.get("tag")
            if (String(from).includes("ore")) {
                dissolution.forEach((item) => {
                    event.custom({
                        type: "mmcr:machine_recipe",
                        recipe_pool: "kubejs:ore_dissolution_chamber",
                        tick_time: 100,
                        requirements: [
                            { type: "minecraft:item", io: "input", item: { tag: from }, count: 1 },
                            { type: "mekanism:chemical", io: "input", kind: "chemical", id: item[0], amount: item[1] },
                            { type: "neoforge:energy", io: "input", fe_per_tick: 200000 },
                            { type: "mekanism:chemical", io: "output", kind: "chemical", id: result, amount: 1000 * item[2] },
                        ]
                    }).id(`kjs/mmcr/ore_dissolution_chamber/${item[0].split(":")[1]}/${String(from).split(":")[1].slice(1, -1)}`)
                })
            }
        }
    })
})