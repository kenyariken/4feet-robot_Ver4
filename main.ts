// Aボタンで歩行開始・停止を切り替え
input.onButtonPressed(Button.A, function () {
    if (isWalking) {
        isWalking = false
        calibrateServos()
    } else {
        isWalking = true
    }
})
// キャリブレーション（すべてのサーボを90°にセット）
function calibrateServos () {
    pins.servoWritePin(AnalogPin.P11, 90)
    pins.servoWritePin(AnalogPin.P14, 90)
    pins.servoWritePin(AnalogPin.P12, 90)
    pins.servoWritePin(AnalogPin.P13, 90)
}
let isWalking = false
calibrateServos()
// 歩行ループ
basic.forever(function () {
    if (isWalking) {
        pins.servoWritePin(AnalogPin.P11, 30)
        pins.servoWritePin(AnalogPin.P14, 150)
        pins.servoWritePin(AnalogPin.P12, 30)
        pins.servoWritePin(AnalogPin.P13, 150)
        basic.pause(200)
        pins.servoWritePin(AnalogPin.P11, 150)
        pins.servoWritePin(AnalogPin.P14, 30)
        pins.servoWritePin(AnalogPin.P12, 150)
        pins.servoWritePin(AnalogPin.P13, 30)
        basic.pause(200)
    }
})
