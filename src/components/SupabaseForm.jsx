import React from 'react'
import { useForm } from 'react-hook-form'
import { supabase } from '../services/supabaseClient'

export const SupabaseForm = () => {

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    defaultValues: {
      projectName: '',
      developerEmail: '',
      priorityLevel: 'Low',
      deploymentDate: '',
      versionNumber: '',
      isPublic: false,
      repositoryUrl: '',
      teamLead: '',
      budgetCode: '',
      description: ''
    }
  })

  const submitHandler = async (frmData) => {

    const { error } = await supabase
      .from('supabase_portal')
      .insert([frmData])

    if (error) {
      console.log(error)
      alert('Submit failed')
      return
    }

    alert('Submitted!')
    reset()
  }

  return (
    <>
      <h2 className='mb-3'>Supabase Portal</h2>

      <form onSubmit={handleSubmit(submitHandler)}>

        <div className='mb-3'>
          <label className='form-label'>Project Name</label>
          <input
            type='text'
            className='form-control'
            {...register('projectName', {
              required: 'Required',
              minLength: { value: 5, message: 'Min 5 chars' }
            })}
          />
          {errors.projectName && <small className='text-danger'>{errors.projectName.message}</small>}
        </div>

        <div className='mb-3'>
          <label className='form-label'>Developer Email</label>
          <input
            type='email'
            className='form-control'
            {...register('developerEmail', {
              required: 'Required',
              pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' }
            })}
          />
          {errors.developerEmail && <small className='text-danger'>{errors.developerEmail.message}</small>}
        </div>

        <div className='mb-3'>
          <label className='form-label'>Priority Level</label>
          <select
            className='form-control'
            {...register('priorityLevel', { required: 'Required' })}
          >
            <option value='Low'>Low</option>
            <option value='Medium'>Medium</option>
            <option value='High'>High</option>
          </select>
          {errors.priorityLevel && <small className='text-danger'>{errors.priorityLevel.message}</small>}
        </div>

        <div className='mb-3'>
          <label className='form-label'>Deployment Date</label>
          <input
            type='date'
            className='form-control'
            {...register('deploymentDate', { required: 'Required' })}
          />
          {errors.deploymentDate && <small className='text-danger'>{errors.deploymentDate.message}</small>}
        </div>

        <div className='mb-3'>
          <label className='form-label'>Version Number</label>
          <input
            type='number'
            className='form-control'
            {...register('versionNumber', {
              required: 'Required',
              valueAsNumber: true,
              validate: (v) => (v > 0 ? true : 'Must be > 0')
            })}
          />
          {errors.versionNumber && <small className='text-danger'>{errors.versionNumber.message}</small>}
        </div>

        <div className='mb-3 form-check'>
          <input
            type='checkbox'
            className='form-check-input'
            {...register('isPublic')}
          />
          <label className='form-check-label'>Public Project?</label>
        </div>

        <div className='mb-3'>
          <label className='form-label'>Repository URL</label>
          <input
            type='url'
            className='form-control'
            {...register('repositoryUrl', {
              pattern: { value: /^https?:\/\/.+/i, message: 'Invalid url' }
            })}
          />
          {errors.repositoryUrl && <small className='text-danger'>{errors.repositoryUrl.message}</small>}
        </div>

        <div className='mb-3'>
          <label className='form-label'>Team Lead</label>
          <input
            type='text'
            className='form-control'
            {...register('teamLead', { required: 'Required' })}
          />
          {errors.teamLead && <small className='text-danger'>{errors.teamLead.message}</small>}
        </div>

        <div className='mb-3'>
          <label className='form-label'>Budget Code</label>
          <input
            type='password'
            className='form-control'
            {...register('budgetCode', {
              maxLength: { value: 8, message: 'Max 8 chars' }
            })}
          />
          {errors.budgetCode && <small className='text-danger'>{errors.budgetCode.message}</small>}
        </div>

        <div className='mb-3'>
          <label className='form-label'>Description</label>
          <textarea
            rows='4'
            className='form-control'
            {...register('description', {
              maxLength: { value: 200, message: 'Max 200 chars' }
            })}
          />
          {errors.description && <small className='text-danger'>{errors.description.message}</small>}
        </div>

        <button className='btn btn-success' disabled={isSubmitting}>
          {isSubmitting ? 'Submitting...' : 'Submit'}
        </button>

      </form>
    </>
  )
}