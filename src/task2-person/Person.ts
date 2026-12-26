export class Person {
  protected name: string;
  protected address: string;

  constructor(name: string, address: string) {
    this.name = name;
    this.address = address;
  }

  public toString(): string {
    return `Name: ${this.name}, Address: ${this.address}`;
  }
}
