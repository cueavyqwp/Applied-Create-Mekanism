const ShootKey = Java.loadClass("com.tacz.guns.client.input.ShootKey")

// 近战武器列表(GunId)
const meleeWeapons = ["create_armorer:special_melee_wrench"]

// 是否是近战武器
function isMelee(item) {
    return meleeWeapons.includes(String(item.toJson().get("components").get("minecraft:custom_data").get("GunId")).slice(1, -1))
}

ClientEvents.tick(event => {
    let player = event.player
    let item = player.getMainHandItem()
    if (item.id != "tacz:modern_kinetic_gun") {
        return
    }
    // 近战
    if (isMelee(item) && ShootKey.SHOOT_KEY.isDown()) {
        player.melee()
    }
})