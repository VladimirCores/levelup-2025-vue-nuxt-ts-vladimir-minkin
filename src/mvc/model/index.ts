const cleanupTodoFromLocalState = ({
  isSelected: _,
  isDeleting: __,
  isUpdating: ___,
  ...todoVO
}: TodoVO) => todoVO;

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

  static prepareTodoForUpdateText(input: TodoVO, text: string):TodoVO {
    return new TodoVO(
      input.id,
      text,
      input.isCompleted,
      input.createdAt
    );
  }

  static prepareTodoForUpdateComplete(input: TodoVO, isCompleted: boolean):TodoVO {
    return new TodoVO(
      input.id,
      input.text,
      isCompleted,
      input.createdAt
    );
  }

  static withoutLocalState(input: TodoVO): Record<string, any> {
    return cleanupTodoFromLocalState(input);
  }

  public isSelected: boolean;
  public isDeleting: boolean;
  public isUpdating: boolean;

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
    this.isUpdating = false;
    this.createdAt = Date.now();
    this.modifiedAt = Date.now();
  }
}

export { TodoVO };
