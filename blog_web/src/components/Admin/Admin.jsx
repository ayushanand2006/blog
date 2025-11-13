import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../LAYOUT/Navbar'

const Admin = () => {
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState({ totals: {}, top: {} })
  const navigate = useNavigate()

  const fetchOverview = async () => {
    try {
      const res = await axios.get('http://127.0.0.1:3000/stats/admin/overview')
      setData(res.data)
    } catch (e) {
      console.log('admin overview error', e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const role = JSON.parse(localStorage.getItem('userrole'))
    if (role !== 'admin') {
      navigate('/Home')
      return
    }
    fetchOverview()
  }, [])

  const { totals, top } = data || {}

  return (
    <div className="bg-light min-vh-100">
      <Navbar />
      <div className="container py-4">
        <h3 className="mb-4">Admin Overview</h3>
        {loading ? (
          <p className="text-muted">Loading...</p>
        ) : (
          <>
            <div className="row g-3 mb-4">
              <div className="col-sm-6 col-lg-3">
                <div className="card medium-elev">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="text-muted">Users</span>
                      <i className="fa-regular fa-user"></i>
                    </div>
                    <h4 className="mt-2">{totals?.totalUsers || 0}</h4>
                  </div>
                </div>
              </div>
              <div className="col-sm-6 col-lg-3">
                <div className="card medium-elev">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="text-muted">Blogs</span>
                      <i className="fa-regular fa-newspaper"></i>
                    </div>
                    <h4 className="mt-2">{totals?.totalBlogs || 0}</h4>
                  </div>
                </div>
              </div>
              <div className="col-sm-6 col-lg-3">
                <div className="card medium-elev">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="text-muted">Likes</span>
                      <i className="fa-regular fa-heart"></i>
                    </div>
                    <h4 className="mt-2">{totals?.totalLikes || 0}</h4>
                  </div>
                </div>
              </div>
              <div className="col-sm-6 col-lg-3">
                <div className="card medium-elev">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="text-muted">Comments</span>
                      <i className="fa-regular fa-comment"></i>
                    </div>
                    <h4 className="mt-2">{totals?.totalComments || 0}</h4>
                  </div>
                </div>
              </div>
            </div>

            <div className="row g-3">
              <div className="col-lg-6">
                <div className="card medium-elev">
                  <div className="card-body">
                    <h5 className="mb-3">Top Blogs by Comments</h5>
                    {(top?.blogsByComments || []).slice(0,5).map((b) => (
                      <div key={b._id} className="d-flex justify-content-between py-2 border-bottom">
                        <span className="text-truncate" style={{maxWidth:'65%'}}>{b.title}</span>
                        <span className="text-muted">{(b.comments||[]).length}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="card medium-elev">
                  <div className="card-body">
                    <h5 className="mb-3">Top Blogs by Likes</h5>
                    {(top?.blogsByLikes || []).slice(0,5).map((b) => (
                      <div key={b._id} className="d-flex justify-content-between py-2 border-bottom">
                        <span className="text-truncate" style={{maxWidth:'65%'}}>{b.title}</span>
                        <span className="text-muted">{(b.likes||[]).length}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Admin