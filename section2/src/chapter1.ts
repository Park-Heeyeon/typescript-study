// number
let num1: number = 123;
let num2: number = -123;
let num3: number = 0.123;
let num4: number = -0.123;
let num5: number = Infinity;
let num6: number = -Infinity;
let num7: number = NaN;
// num1 = "hello"; 오류 발생 !

// string
let str1: string = "hello";
let str2: string = "hello";
let str3: string = `hello`;
let str4: string = `hello ${num1}`;
// str1 = 123; 오류 발생 !

// boolean
let bool1: boolean = true;
let bool2: boolean = false;

// null
let null1: null = null;
// null1 = 123; 오류 발생 !

// undefined
let unde1: undefined = undefined;

/**
 * 자바스크립트에서는 변수를 선언하고 초기값이 없을 경우
 * null 값으로 초기화 하는 경우가 많은데
 * 타입스크립트에서는 해당 사항이 허용되지 않는다.
 * 특정 원시타입에 잠깐이라도 타입에 맞지 않은 (ex: null) 값을 넣으려면
 * compilerOptions의 strictNullChecks:false를 선언해주면 된다
 * 즉, 엄격하게 null 타입 체크를 할 것인가에 대한 속성
 */
// let numA: number = null;

/**
 * 리터럴타입
 * 값 그 자체가 타입이 되는 그런 타입을 의미한다.
 * 즉, 변수의 타입이 값 그 자체가 된 타입을 의미한다.
 */
let numA: 10 = 10;
let strA: "안녕하세요" = "안녕하세요";
let boolA: false = false;
// let boolA : fasle = true; => 리터럴 타입과 맞지 않은 값을 넣을 경우에 오류 발생
