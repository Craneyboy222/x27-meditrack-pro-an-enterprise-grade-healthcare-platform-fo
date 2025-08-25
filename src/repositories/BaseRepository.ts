abstract class BaseRepository<T> {
  protected handleError(error: any): void {
    console.error('Database Error:', error);
    throw new Error('An error occurred while accessing the database.');
  }

  abstract findById(id: number): Promise<T | null>;
}

export { BaseRepository };