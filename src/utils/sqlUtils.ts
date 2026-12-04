import { ObjectLiteral, Repository } from 'typeorm';

export default function checkExists<T extends ObjectLiteral>(
  repository: Repository<T>,
  id: number,
): Promise<boolean> {
  return repository.existsBy({ id } as any);
}