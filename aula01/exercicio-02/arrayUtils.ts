// 2 - Migre o código do exercício anterior para TypeScript. Para isso, implemente o código em um arquivo chamado arrayUtils.ts, declarando interfaces e genéricos onde couber. Em seguida, crie um arquivo tsconfig.json com a configuração "strict": true para ativar a verificação mais rigorosa do compilador.


type NumericKeys<T> = {
  [K in keyof T]: NonNullable<T[K]> extends number ? K : never;
}[keyof T];

export const unique = <T>(arr: T[]): T[] => [...new Set(arr)];

export const groupBy = <T extends object, K extends keyof T>(
  arr: T[],
  key: K
): Record<string, T[]> =>
  arr.reduce<Record<string, T[]>>((acc, obj) => {
    const groupKey = String(obj[key]);

    (acc[groupKey] = acc[groupKey] || []).push(obj);

    return acc;
  }, {});

export const sumBy = <T extends object>(
  arr: T[],
  key: NumericKeys<T>
): number =>
  arr.reduce((total, obj) => {
    const value = obj[key];

    return total + (typeof value === 'number' ? value : 0);
  }, 0);