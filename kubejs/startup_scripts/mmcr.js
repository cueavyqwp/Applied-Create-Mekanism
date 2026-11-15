MMCREvents.startup(event => {
    // 虚拟龙场
    const VirtualDragonSpace = event.createMachine("kubejs:virtual_dragon_space")
        .recipePool("kubejs:virtual_dragon_space")
        .appearance("mmcr:base_casing")
        .allowVerticalFacing()
        .fullyRotationallySymmetric()
    VirtualDragonSpace.register()
    // 蒸汽机
    const SteamMachine = event.createMachine("kubejs:steam_machine")
        .recipePool("kubejs:steam_machine")
        .appearance("create:andesite_casing")
        .allowVerticalFacing()
    SteamMachine.register()
    // 矿石溶解室
    const OreDissolutionChamber = event.createMachine("kubejs:ore_dissolution_chamber")
        .recipePool("kubejs:ore_dissolution_chamber")
        .appearance("mmcr:base_casing")
        .allowVerticalFacing()
        .allowMultithreading()
        .allowParallelism()
        .maxParallelAmount(16)
    OreDissolutionChamber.register()
})