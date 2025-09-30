class TodoVO {
  static fromJSON(json: any): TodoVO {
    return new TodoVO(
      json.id || Date.now().toString(),
      json.text,
      json.isCompleted,
      json.createdAt,
      json.modifiedAt,
    );
  }

  public isSelected: boolean;
  public isDeleting: boolean;

  constructor(
    public id: string,
    public text: string,
    public isCompleted?: boolean,
    public createdAt?: number,
    public modifiedAt?: number,
  ) {
    this.id = id;
    this.text = text;
    this.isCompleted = !!isCompleted;
    this.isSelected = false;
    this.isDeleting = false;
    this.createdAt = Date.now();
    this.modifiedAt = Date.now();
  }
}

export { TodoVO };
