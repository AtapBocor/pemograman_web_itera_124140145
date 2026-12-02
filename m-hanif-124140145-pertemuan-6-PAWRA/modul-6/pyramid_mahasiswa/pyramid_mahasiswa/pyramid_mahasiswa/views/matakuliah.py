
from pyramid.view import view_config
from pyramid.httpexceptions import HTTPBadRequest

from .. import models


@view_config(route_name='matakuliah_list', request_method='GET', renderer='json')
def matakuliah_list(request):
    dbsession = request.dbsession
    data = dbsession.query(models.Matakuliah).all()

    return {
        'matakuliah': [item.to_dict() for item in data]
    }


@view_config(route_name='matakuliah_detail', request_method='GET', renderer='json')
def matakuliah_detail(request):
    dbsession = request.dbsession
    id = int(request.matchdict['id'])

    matakuliah = dbsession.query(models.Matakuliah).filter_by(id=id).first()

    if not matakuliah:
        request.response.status_code = 404
        return {
            'error': f'Matakuliah dengan ID {id} tidak ditemukan'
        }

    return matakuliah.to_dict()


@view_config(route_name='matakuliah_add', request_method='POST', renderer='json')
def matakuliah_add(request):
    dbsession = request.dbsession
    data = request.json_body

    required_fields = ['kode_mk', 'nama_mk', 'sks', 'semester']

    for field in required_fields:
        if field not in data or data[field] in (None, ''):
            raise HTTPBadRequest(
                json_body={'error': f'Field {field} wajib diisi!'}
            )

    try:
        sks = int(data['sks'])
        semester = int(data['semester'])

        if sks <= 0 or semester <= 0:
            raise ValueError()

    except (ValueError, TypeError):
        raise HTTPBadRequest(
            json_body={
                'error': 'SKS dan semester harus berupa angka positif!'
            }
        )

    matakuliah = models.Matakuliah(
        kode_mk=data['kode_mk'],
        nama_mk=data['nama_mk'],
        sks=sks,
        semester=semester
    )

    dbsession.add(matakuliah)
    dbsession.flush()

    return {
        'success': True,
        'message': 'Matakuliah berhasil ditambahkan',
        'matakuliah': matakuliah.to_dict()
    }


@view_config(route_name='matakuliah_update', request_method='PUT', renderer='json')
def matakuliah_update(request):
    dbsession = request.dbsession
    id = int(request.matchdict['id'])

    matakuliah = dbsession.query(models.Matakuliah).filter_by(id=id).first()

    if not matakuliah:
        request.response.status_code = 404
        return {
            'error': f'Matakuliah dengan ID {id} tidak ditemukan'
        }

    data = request.json_body

    if 'kode_mk' in data:
        matakuliah.kode_mk = data['kode_mk']

    if 'nama_mk' in data:
        matakuliah.nama_mk = data['nama_mk']

    try:
        if 'sks' in data:
            sks = int(data['sks'])
            if sks <= 0:
                raise ValueError()
            matakuliah.sks = sks

        if 'semester' in data:
            semester = int(data['semester'])
            if semester <= 0:
                raise ValueError()
            matakuliah.semester = semester

    except (ValueError, TypeError):
        raise HTTPBadRequest(
            json_body={
                'error': 'SKS dan semester harus berupa angka positif!'
            }
        )

    dbsession.flush()

    return {
        'success': True,
        'message': 'Matakuliah berhasil diperbarui',
        'matakuliah': matakuliah.to_dict()
    }


@view_config(route_name='matakuliah_delete', request_method='DELETE', renderer='json')
def matakuliah_delete(request):
    dbsession = request.dbsession
    id = int(request.matchdict['id'])

    matakuliah = dbsession.query(models.Matakuliah).filter_by(id=id).first()

    if not matakuliah:
        request.response.status_code = 404
        return {
            'error': f'Matakuliah dengan ID {id} tidak ditemukan'
        }

    dbsession.delete(matakuliah)

    return {
        'success': True,
        'message': f'Matakuliah dengan ID {id} berhasil dihapus'
    }
