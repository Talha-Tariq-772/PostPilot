import { memo, useMemo, useState } from "react";
import { FiPlus } from "react-icons/fi";
import { Button } from "components/ui/Button";
import { Card } from "components/ui/Card";
import { Input, Select, Textarea } from "components/ui/Field";
import { SectionHeading } from "components/ui/SectionHeading";

const initialFormState = {
  title: "",
  category: "Product",
  status: "scheduled",
  priority: "medium",
  body: "",
  tags: "",
};

const PostComposer = memo(function PostComposer({ onSubmit }) {
  const [formState, setFormState] = useState(initialFormState);

  const bodyWordCount = useMemo(
    () =>
      formState.body.trim().length > 0
        ? formState.body.trim().split(/\s+/).length
        : 0,
    [formState.body]
  );

  function handleChange(event) {
    const { name, value } = event.target;
    setFormState((currentState) => ({
      ...currentState,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!formState.title.trim() || !formState.body.trim()) return;

    onSubmit(formState);
    setFormState(initialFormState);
  }

  return (
    <Card className="relative space-y-7 overflow-hidden px-5 py-6 sm:px-6 lg:px-7" id="workflow">
      <div className="absolute right-0 top-0 h-28 w-28 rounded-full bg-accent-soft/70 blur-3xl dark:bg-cyan-400/10" />
      <SectionHeading
        action={
          <Button
            className="w-full sm:w-auto"
            form="post-composer-form"
            type="submit"
          >
            <FiPlus className="h-4 w-4" />
            Create Post
          </Button>
        }
        description="Add a draft with clear workflow details."
        eyebrow="Quick Draft"
        title="Create a post"
      />

      <form
        className="relative grid gap-6"
        id="post-composer-form"
        onSubmit={handleSubmit}
      >
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.45fr)_repeat(3,minmax(0,0.82fr))]">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-ink" htmlFor="composer-title">
              Title
            </label>
            <Input
              id="composer-title"
              name="title"
              onChange={handleChange}
              placeholder="Q2 product activation playbook"
              value={formState.title}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-ink" htmlFor="category">
              Category
            </label>
            <Select
              id="category"
              name="category"
              onChange={handleChange}
              value={formState.category}
            >
              <option value="Product">Product</option>
              <option value="Growth">Growth</option>
              <option value="Engineering">Engineering</option>
              <option value="Customer Success">Customer Success</option>
              <option value="Revenue">Revenue</option>
              <option value="Operations">Operations</option>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-ink" htmlFor="status">
              Status
            </label>
            <Select
              id="status"
              name="status"
              onChange={handleChange}
              value={formState.status}
            >
              <option value="draft">Draft</option>
              <option value="scheduled">Scheduled</option>
              <option value="published">Published</option>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-ink" htmlFor="priority">
              Priority
            </label>
            <Select
              id="priority"
              name="priority"
              onChange={handleChange}
              value={formState.priority}
            >
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </Select>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(240px,0.85fr)]">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-ink" htmlFor="body">
              Content brief
            </label>
            <Textarea
              id="body"
              name="body"
              onChange={handleChange}
              placeholder="Outline the angle, key points, audience, and conversion goal."
              value={formState.body}
            />
            <p className="text-xs text-muted">
              {bodyWordCount} words
            </p>
          </div>

          <div className="space-y-5 rounded-[28px] border border-stroke/70 bg-panel-elevated/85 p-4 lg:p-5">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-ink" htmlFor="tags">
                Tags
              </label>
              <Input
                id="tags"
                name="tags"
                onChange={handleChange}
                placeholder="analytics, launch, onboarding"
                value={formState.tags}
              />
              <p className="text-xs leading-5 text-muted">Optional. Separate tags with commas.</p>
            </div>

            <div className="rounded-[24px] border border-dashed border-stroke/80 bg-panel px-4 py-4">
              <p className="text-sm text-muted">
                New posts appear in the queue immediately.
              </p>
            </div>
          </div>
        </div>
      </form>
    </Card>
  );
});

export { PostComposer };
