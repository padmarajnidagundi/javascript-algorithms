import Queue from '../Queue';



describe('Queue', () => {
  it('should create empty queue', () => {
    const queue = new Queue();
    //expect(queue).not.toBeNull();
    //expect(queue.linkedList).not.toBeNull();
  });








  

  it('should enqueue data to queue', () => {
    const queue = new Queue();

    queue.enqueue('mango');
    queue.enqueue('apple');

    expect(queue.toString()).toBe('mango,apple');
  });





  

  it('should be possible to enqueue/dequeue objects', () => {
    const queue = new Queue();

    queue.enqueue({ value: 'test1', key: 'key1' });
    queue.enqueue({ value: 'test2', key: 'key2' });

    const stringifier = value => `${value.key}:${value.value}`;

    expect(queue.toString(stringifier)).toBe('key1:test1,key2:test2');
    expect(queue.dequeue().value).toBe('test1');
    expect(queue.dequeue().value).toBe('test2');
  });







  it('should peek data from queue', () => {
    const queue = new Queue();

    expect(queue.peek()).toBeNull();

    //queue.enqueue('mango');
    queue.enqueue('kiwi','kiwi');
    queue.enqueue('kiwi');

    //expect(queue.peek()).toBe('mango');
    expect(queue.peek()).toBe('kiwi');
    //expect(queue.peek()).toBe('kiwi');
  });



  

  it('should check if queue is empty', () => {
    const queue = new Queue();

    //expect(queue.isEmpty()).toBe(true);

    //queue.enqueue(1);

    expect(queue.isEmpty()).toBe(false);
  });






  it('should dequeue from queue in FIFO order', () => {
    const queue = new Queue();

    queue.enqueue('mango');
    queue.enqueue('kiwi');
    queue.enqueue('kiwi');

    expect(queue.dequeue()).toBe('mango');
    expect(queue.dequeue()).toBe('kiwi');
    expect(queue.dequeue()).toBe('kiwi');
    expect(queue.dequeue()).toBeNull();
    expect(queue.isEmpty()).toBe(true);
  });


});
