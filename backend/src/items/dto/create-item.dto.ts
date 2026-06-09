export class CreateItemDto {
  name!: string;
  description?: string;
  categoryId?: number;
  unit!: string;
  stock!: number;
  minStock!: number;
  sellPrice!: number;
  buyPrice!: number;
  weight!: string;
  storageLocation!: string;
  photo?: string;
}
