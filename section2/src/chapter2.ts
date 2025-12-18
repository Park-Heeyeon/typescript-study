// 배열 : 배열 내의 요소의 타입이 한가지인 경우
let numArr: number[] = [1, 2, 3];
let strArr: string[] = ["hello", "world"];
let boolArr: Array<boolean> = [false, true, true]; // <> 안에 타입을 집어넣는 문법은 '제네릭문법'이라고 한다.

// 배열 : 배열 내의 요소의 타입이 다양할 경우
let multiArr: (number | string)[] = [1, "hello"]; // union type(|)

// 다차원 배열을 정의하는 방법
let doubleArr: number[][] = [
  [1, 2, 3],
  [4, 5],
];

/**
 *  튜플 타입 : 타입스크립트에서만 제공하는 타입 => 길이와 타입이 고정된 배열
 *  튜플 타입의 경우 자바스크립트로 컴파일 되는걸 보면 일반 자바스크립트 배열로 변환이 된다.
 *  그렇기 떄문에 push() 또는 pop() 메소드 사용이 가능하다. => 오류 발생 x
 **/
let tup1: [number, number] = [1, 2];
// tup1 = [1,2,3]; 오류 발생
// tup1 = [1]; 오류 발생
let tup2: [number, string, boolean] = [1, "a", true];
// tup2 = [false, 'hello', 2]; 오류 발생
/**
 * 튜플을 유용하게 사용할 수 있는 상황은 아래와 같다.
 * index에 넣어야 하는 값이 정해져있고 그 순서를 지키는게 중요할 때
 * 이때 튜플 타입을 사용하면 유용하게 사용할 수 있다.
 */
const users: [string, number][] = [
  ["박희연", 1],
  ["박아무개", 2],
  ["김아무개", 3],
  ["이아무개", 4],
  //   [5, "최아무개"],
];
