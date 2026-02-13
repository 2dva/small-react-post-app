import { Segment } from '../../components/Segment'
import { Button } from '../../components/Button'
import { FormItems } from '../../components/FormItems'
import { Input } from '../../components/Input'
import { Textarea } from '../../components/Textarea'
import { useFormik } from 'formik'
import { withZodSchema } from 'formik-validator-zod'
import { z } from 'zod'
import { postStore } from '../../store/post'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { Alert } from '../../components/Alert'
import css from './index.module.scss'

const delay = (d: number) => { return new Promise((res) => { setTimeout(() => res(0),d*1e3)})}

// type TZodSchema extends 
const validationSchema: z.ZodTypeAny = z.object({
    name: z.string().min(1),
    nick: z.string().min(1).regex(/^[a-z0-9-]+$/),
    description: z.string().min(1),
    text: z.string().min(100, 'Text should be at least 100 charachters long'),
  })

export const NewPostPage = () => {
  const [successMessageVisible, setSuccessMessageVisible] = useState(false)
  const [submittingError, setSubmittingError] = useState<string | null>(null)

  const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      name: 'test name',
      nick: '',
      description: 'test descr',
      text: 'Create PostCreate PostCreate PostCreate Post sfdsfsf ssrwere\n \
        Create PostCreate PostCreate PostCreate PostCreate PostCreate  asd\n \
        PostCreate PostCreate PostCreate PostCreate PostCreate PostCreate Post',
    },
    validate: withZodSchema(validationSchema),
    onSubmit: async (values) => {
      console.info('Submitted:', values)
      try {
        await delay(1)
        postStore.addPost(values)
        formik.resetForm()
        setSuccessMessageVisible(true)
        setTimeout(() => setSuccessMessageVisible(false), 3000)
        navigate('/')
      } catch(e: any) {
        setSubmittingError(e?.message || 'Submitting error')
        setTimeout(() => setSubmittingError(null), 3000)
      }
    },
  })

  const buttonProps = {}
  return (
    <Segment title="New Post">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          formik.handleSubmit()
        }}
      >
        <FormItems>
          <div className={css.spanNames}>
            <Input name="name" label="Name" formik={formik} width={245} maxWidth={250} />
            <Input name="nick" label="Nick" formik={formik} width={245} maxWidth={250} />
          </div>
          <Input name="description" label="Description" formik={formik} maxWidth={500} />
          <Textarea name="text" label="Text" formik={formik} />
          {!formik.isValid && !!formik.submitCount && <div style={{ color: 'red' }}>Some fields are invalid</div>}
          {!!submittingError && <Alert color="red">{submittingError}</Alert>}
          {successMessageVisible && <Alert color="green">Post created!</Alert>}
          <Button {...buttonProps} loading={formik.isSubmitting}>
            Create Post
          </Button>
        </FormItems>
      </form>
    </Segment>
  )
}
