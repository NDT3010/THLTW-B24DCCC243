import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { Row, Col, Card, Tag } from 'antd';
import { useTaskContext, Task } from '../context/TaskContext';
import moment from 'moment';

const COLUMNS: { id: Task['status']; title: string }[] = [
  { id: 'TODO', title: 'Cần làm' },
  { id: 'DOING', title: 'Đang làm' },
  { id: 'DONE', title: 'Hoàn thành' }
];

export default function Board() {
  const { tasks, updateTaskStatus } = useTaskContext();

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    const { source, destination, draggableId } = result;
    if (source.droppableId !== destination.droppableId) {
      updateTaskStatus(draggableId, destination.droppableId as Task['status']);
    }
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Row gutter={24}>
        {COLUMNS.map(col => (
          <Col span={8} key={col.id}>
            <div style={{ background: '#e6f4ff', padding: '16px', borderRadius: '8px', minHeight: '70vh' }}>
              <h3 style={{ marginBottom: 16 }}>{col.title} ({tasks.filter(t => t.status === col.id).length})</h3>
              <Droppable droppableId={col.id}>
                {(provided) => (
                  <div {...provided.droppableProps} ref={provided.innerRef} style={{ minHeight: '100%' }}>
                    {tasks.filter(t => t.status === col.id).map((task, index) => (
                      <Draggable key={task.id} draggableId={task.id} index={index}>
                        {(provided) => (
                          <div ref={provided.innerRef} {...provided.draggableProps} {...provided.dragHandleProps} style={{ marginBottom: 12, ...provided.draggableProps.style }}>
                            <Card size="small" hoverable>
                              <div style={{ fontWeight: 500, marginBottom: 8 }}>{task.name}</div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Tag color={task.priority === 'High' ? 'red' : task.priority === 'Medium' ? 'orange' : 'blue'}>
                                  {task.priority}
                                </Tag>
                                <span style={{ fontSize: 12, color: '#888' }}>
                                  {moment(task.deadline).format('DD/MM')}
                                </span>
                              </div>
                            </Card>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          </Col>
        ))}
      </Row>
    </DragDropContext>
  );
}