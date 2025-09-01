radio.onReceivedString(function (receivedString) {
    if (receivedString == "vooruit") {
        CutebotPro.fullSpeedAhead()
    } else if (receivedString == "achteruit") {
        CutebotPro.fullAstern()
    } else if (receivedString == "stop") {
        CutebotPro.extendMotorStop()
    } else if (receivedString == "rechts") {
        CutebotPro.pwmCruiseControl(100, 60)
    } else if (receivedString == "links") {
        CutebotPro.pwmCruiseControl(50, 100)
    } else {
    	
    }
})
radio.setGroup(128)
basic.forever(function () {
    CutebotPro.colorLight(CutebotProRGBLight.RGBL, 0x0000ff)
    CutebotPro.colorLight(CutebotProRGBLight.RGBR, 0xff0080)
})
