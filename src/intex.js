//1
const delayedPromise = (value, delay) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(value)
        }, delay)
    })
}
const promiseA = delayedPromise('Викликано 1 проміс', 3000)
const promiseB = delayedPromise('Викликано 2 проміс', 1000)
const promiseC = delayedPromise('Викликано 3 проміс', 2000)
const promiseD = delayedPromise('Викликано 4 проміс', 5000)
const promiseE = delayedPromise('Викликано 5 проміс', 4000)

Promise.all([promiseA, promiseB, promiseC, promiseD, promiseE])
    .then(value => console.log(value))
    .catch(error => console.log(error))

//2

const randomDelay = (value) => {
    const delay = Math.floor(Math.random() * (5000 - 1000 + 1) + 1000)
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(`Проміс: ${value}, час: ${delay}`)
        }, delay)
    })
}
const promise1 = randomDelay('проміс 1')
const promise2 = randomDelay('проміс 2')
const promise3 = randomDelay('проміс 3')
const promise4 = randomDelay('проміс 4')
const promise5 = randomDelay('проміс 5')

Promise.race([promise1, promise2, promise3, promise4, promise5])
    .then(winner => console.log(`Найшвидший проміс: ${winner}`))
    .catch(error => console.log(error))