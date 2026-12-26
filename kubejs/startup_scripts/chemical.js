const chemical = {
    "nitrogen": 0x00bfc1,
    "nitrogen_monoxide": 0x82a3c6,
    "nitrogen_dioxide": 0x8aaac6,
    "ammonia": 0xd6d8d2,
    "nitric_acid": 0x30ff97,
    "aqua_regia": 0xffd06b
}

StartupEvents.registry("mekanism:chemical", (event) => {
    // 自定义化学品
    Object.keys(chemical).forEach(id => {
        event.create(`kubejs:chemical/${id}`).tint(chemical[id])
    })
})
