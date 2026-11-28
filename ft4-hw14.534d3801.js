//1
const delayedPromise = (value, delay)=>{
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            resolve(value);
        }, delay);
    });
};
const promiseA = delayedPromise("\u0412\u0438\u043A\u043B\u0438\u043A\u0430\u043D\u043E 1 \u043F\u0440\u043E\u043C\u0456\u0441", 3000);
const promiseB = delayedPromise("\u0412\u0438\u043A\u043B\u0438\u043A\u0430\u043D\u043E 2 \u043F\u0440\u043E\u043C\u0456\u0441", 1000);
const promiseC = delayedPromise("\u0412\u0438\u043A\u043B\u0438\u043A\u0430\u043D\u043E 3 \u043F\u0440\u043E\u043C\u0456\u0441", 2000);
const promiseD = delayedPromise("\u0412\u0438\u043A\u043B\u0438\u043A\u0430\u043D\u043E 4 \u043F\u0440\u043E\u043C\u0456\u0441", 5000);
const promiseE = delayedPromise("\u0412\u0438\u043A\u043B\u0438\u043A\u0430\u043D\u043E 5 \u043F\u0440\u043E\u043C\u0456\u0441", 4000);
Promise.all([
    promiseA,
    promiseB,
    promiseC,
    promiseD,
    promiseE
]).then((value)=>console.log(value)).catch((error)=>console.log(error));
//2
const randomDelay = (value)=>{
    const delay = Math.floor(Math.random() * 4001 + 1000);
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            resolve(`\u{41F}\u{440}\u{43E}\u{43C}\u{456}\u{441}: ${value}, \u{447}\u{430}\u{441}: ${delay}`);
        }, delay);
    });
};
const promise1 = randomDelay("\u043F\u0440\u043E\u043C\u0456\u0441 1");
const promise2 = randomDelay("\u043F\u0440\u043E\u043C\u0456\u0441 2");
const promise3 = randomDelay("\u043F\u0440\u043E\u043C\u0456\u0441 3");
const promise4 = randomDelay("\u043F\u0440\u043E\u043C\u0456\u0441 4");
const promise5 = randomDelay("\u043F\u0440\u043E\u043C\u0456\u0441 5");
Promise.race([
    promise1,
    promise2,
    promise3,
    promise4,
    promise5
]).then((winner)=>console.log(`\u{41D}\u{430}\u{439}\u{448}\u{432}\u{438}\u{434}\u{448}\u{438}\u{439} \u{43F}\u{440}\u{43E}\u{43C}\u{456}\u{441}: ${winner}`)).catch((error)=>console.log(error));

//# sourceMappingURL=ft4-hw14.534d3801.js.map
