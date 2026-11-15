const fluid = {
    "redstone": [0xeb473f, true],
    "diamond": [0x90ede3, true],
    "refined_obsidian": [0x705999, true],
    "gold": [0xffd700, true],
    "carbon": [0x545454, true],
    "nitrogen": [0x00f7da, false]
}

StartupEvents.registry("fluid", (event) => {
    // 熔融mek化学品
    Object.keys(fluid).forEach(id => {
        let item = fluid[id]
        event.create(`kubejs:fluid/${id}`, item[1] ? "kubejs:thick" : "kubejs:thin").tint(item[0]).noBlock()
    })
})
