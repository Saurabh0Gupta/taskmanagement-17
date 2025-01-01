export class TaskSearchModel {
    public PageNumber: number = 0;
    public PageSize: number = 10;
    public SortBy?: string = "Due Date";
    public SortOrder?: any = 0;
    public TotalPages: number = 1;
    public TotalCount: number = 10;
    public SearchText: string = "";
    // public Filter: number = null;
    public ViewType: number=0;
  }